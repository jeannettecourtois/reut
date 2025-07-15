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
import Role from '@/Components/Role';

// Define locale for French calendar formatting
const locales = {
  fr: fr,
};

// Setup localizer for the calendar (date-fns)
const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: ()=> startOfWeek(new Date(), { weekStartsOn: 1 }), // Start week on Monday
  getDay,
  locales,
});

const CalendarPage = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    // Fetch room data from backend
    axios.get('http://127.0.0.1:8000/api/rooms')
      .then(response => {
        const data = response.data;
        const now = new Date();

        // Transform each room entry into a calendar event
        const formattedEvents = data.map((room: any, index: number) => {
          // Simulate date using index to avoid same-day collisions
          const start = new Date(`${room.available_day}T${room.available_from}`);
          const end = new Date(`${room.available_day}T${room.available_to}`);

          end.setHours(end.getHours() + 1); // Fake 1-hour event

          return {
            title: `${room.type} Room - ${room.name}`, 
            //desc: `${room.description}`, 
            start,
            end,
          };
        });

        setEvents(formattedEvents);
      })
      .catch(error => {
        console.error('API error:', error);
      });
  }, []);

  return (
    <>
      <Header />

      <div className = "p-20 flex flex-column gap-4">
        <Role></Role>
        <Calendar
          className="text-white"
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





