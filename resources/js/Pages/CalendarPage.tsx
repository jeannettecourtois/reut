import React, { useEffect, useState } from 'react';
import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import format from 'date-fns/format';
import parse from 'date-fns/parse';
import startOfWeek from 'date-fns/startOfWeek';
import getDay from 'date-fns/getDay';
import fr from 'date-fns/locale/fr';
import axios from 'axios';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import Header from '../Components/Header';
import Footer from '../Components/Footer';

const locales = { fr };
const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: () => 1,
  getDay,
  locales,
});

const CalendarPage = () => {
  const [events, setEvents] = useState([]);
  const [userStatus, setUserStatus] = useState<string | null>(null);

  useEffect(() => {
    
    axios.get('http://127.0.0.1:8000/api/students') 
      .then(response => {
        setUserStatus(response.data.status);
      })
      .catch(err => console.error('Erreur user:', err));
  }, []);

  useEffect(() => {
    if (!userStatus) return;

    axios.get('http://127.0.0.1:8000/api/rooms')
      .then(response => {
        const data = response.data;

        // Filtrer selon le statut
        const visibleRooms = userStatus === 'NON_MEMBRE'
          ? data.filter((room: any) => room.type === 'art')
          : data;

        const events = visibleRooms.map((room: any) => {
          const start = new Date(`${room.available_day}T${room.available_from}`);
          const end = new Date(`${room.available_day}T${room.available_to}`);

          return {
            title: room.name,
            start,
            end,
          };
        });

        setEvents(events);
      })
      .catch(error => console.error('Erreur API:', error));
  }, [userStatus]);

  return (
    <>
      <Header />
      <div style={{ height: '600px', margin: '20px' }}>
        <h2 className='text-white'>Calendrier des réservations</h2>
        <Calendar
          className='text-white'
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          style={{ height: 500 }}
        />
      </div>
      <Footer />
    </>
  );
};

export default CalendarPage;





