import format from "date-fns/format";
import getDay from "date-fns/getDay";
import parse from "date-fns/parse";
import startOfWeek from "date-fns/startOfWeek";
import fr from "date-fns/locale/fr";
import React, { useState } from "react";
import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import "react-big-calendar/lib/css/react-big-calendar.css";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";


const locales = {
  fr: fr,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: () => 1, // Lundi comme début de semaine (France)
  getDay,
  locales,
});

const events = [
  {
    title: "Réunion importante",
    allDay: true,
    start: new Date(2021, 6, 1),
    end: new Date(2021, 6, 1),
  },
  {
    title: "Vacances",
    start: new Date(2021, 6, 7),
    end: new Date(2021, 6, 10),
  },
  {
    title: "Conférence",
    start: new Date(2021, 6, 20),
    end: new Date(2021, 6, 23),
  },
];

const MyCalendar: React.FC = () => {
  const [newEvent, setNewEvent] = useState<{ title: string; start: Date | null; end: Date | null }>({
    title: "",
    start: null,
    end: null,
  });
  const [allEvents, setAllEvents] = useState(events);

  function handleAddEvent() {
    if (!newEvent.start || !newEvent.end) {
      alert("Merci de choisir une date de début et de fin.");
      return;
    }

    for (let i = 0; i < allEvents.length; i++) {
      const d1 = new Date(allEvents[i].start);
      const d2 = new Date(newEvent.start);
      const d3 = new Date(allEvents[i].end);
      const d4 = new Date(newEvent.end);

      if (((d1 <= d2 && d2 <= d3) || (d1 <= d4 && d4 <= d3))) {
        alert("Conflit de réservation !");
        return;
      }
    }

    setAllEvents([...allEvents, newEvent]);
    setNewEvent({ title: "", start: null, end: null });
  }

  return (
    <div className="App p-4">
      <h1>Calendrier</h1>
      <h2>Ajouter un nouvel évènement</h2>
      <div className="flex space-x-2 mb-4">
        <input
          type="text"
          placeholder="Titre"
          style={{ width: "20%" }}
          value={newEvent.title}
          onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
        />
        <DatePicker
          placeholderText="Date de début"
          selected={newEvent.start}
          onChange={(start) => setNewEvent({ ...newEvent, start })}
          dateFormat="dd/MM/yyyy"
        />
        <DatePicker
          placeholderText="Date de fin"
          selected={newEvent.end}
          onChange={(end) => setNewEvent({ ...newEvent, end })}
          dateFormat="dd/MM/yyyy"
        />
        <button
          style={{ marginTop: "0px", padding: "5px 10px", backgroundColor: "#7B3F61", color: "white", border: "none", borderRadius: "4px" }}
          onClick={handleAddEvent}
        >
          Ajouter
        </button>
      </div>

      <Calendar
        localizer={localizer}
        events={allEvents}
        startAccessor="start"
        endAccessor="end"
        style={{ height: 500, margin: "20px" }}
      />
    </div>
  );
};

export default MyCalendar;
