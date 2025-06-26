import Footer from '../Components/Footer';
import Header from '../Components/Header';
import React from "react";
import { Calendar as BigCalendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "moment/locale/fr";  // Pour français
import "react-big-calendar/lib/css/react-big-calendar.css";
import { useEffect } from "react";
import axios from "axios";


// Localisation moment.js en français
moment.locale('fr');
const localizer = momentLocalizer(moment);

const events = [
  {
    title: "Salle d'Art",
    start: new Date(2025, 5, 26, 10), 
    end: new Date(2025, 5, 26, 11),   
  },
];

const CalendarPage: React.FC = () => {
  return (
    <>
    <Header></Header>
    <div style={{ height: 600, margin: "50px" }}>
      <BigCalendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: 500 }}
      />
    </div>
    <Footer></Footer>
    </>
  );
};

export default CalendarPage;
