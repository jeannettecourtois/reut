import React, { useEffect, useState } from "react";
import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import format from "date-fns/format";
import parse from "date-fns/parse";
import startOfWeek from "date-fns/startOfWeek";
import getDay from "date-fns/getDay";
import fr from "date-fns/locale/fr";
import axios from "axios";
import "react-big-calendar/lib/css/react-big-calendar.css";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import Role from "@/Components/Role";
import Swal from "sweetalert2";
import { usePage } from "@inertiajs/react";

// Define locale for French calendar formatting
const locales = {
    fr: fr,
};

// Setup localizer for the calendar (date-fns)
const localizer = dateFnsLocalizer({
    format,
    parse,
    startOfWeek: () => startOfWeek(new Date(), { weekStartsOn: 1 }), // Start week on Monday
    getDay,
    locales,
});

const CalendarPage = () => {
    type AuthUser = {
        id?: string;
    };
    const { auth } = usePage().props as unknown as { auth: AuthUser };
    //console.log(auth);
    const [events, setEvents] = useState([]);

    const handleEventClick = (event: any) => {
        Swal.fire({
            title: "Confirmer la réservation ?",
            html: `
      <p><strong>${event.title}</strong></p>
      <p>Début : ${event.start.toLocaleString()}</p>
      <p>Fin : ${event.end.toLocaleString()}</p>
    `,
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Réserver",
            cancelButtonText: "Annuler",
        }).then((result) => {
            if (result.isConfirmed) {
                //'name', 'type', 'description', 'available_day', 'available_from', 'available_to'
                // Appel à ton API Laravel pour enregistrer la réservation

                console.log("auth.id =", JSON.stringify(auth.id));
                axios
                    .post("http://127.0.0.1:8000/api/reservations", {
                        date: event.start.toISOString().split("T")[0],
                        student_id: auth.id,
                        room_id: event.room_id,
                        start_time: event.start
                            .toISOString()
                            .split("T")[1]
                            .slice(0, 8),
                        end_time: event.end
                            .toISOString()
                            .split("T")[1]
                            .slice(0, 8),
                    })
                    .then(() => {
                        Swal.fire(
                            "Réservé !",
                            "Votre réservation a été prise en compte.",
                            "success"
                        );
                        // Tu peux aussi rediriger vers /reservations :
                        // window.location.href = '/reservations';
                    })
                    .catch((error) => {
                        Swal.fire("Erreur", "Impossible de réserver", "error");
                        console.error(error);
                    });
            }
        });
    };

    useEffect(() => {
        // Fetch room data from backend
        axios
            .get("http://127.0.0.1:8000/api/rooms")
            .then((response) => {
                const data = response.data;
                const now = new Date();

                // Transform each room entry into a calendar event
                const formattedEvents = data.map((room: any, index: number) => {
                    // Simulate date using index to avoid same-day collisions
                    const start = new Date(
                        `${room.available_day}T${room.available_from}`
                    );
                    const end = new Date(
                        `${room.available_day}T${room.available_to}`
                    );

                    end.setHours(end.getHours() + 1); // Fake 1-hour event

                    return {
                        title: `${room.type} Room - ${room.name}`,
                        //desc: `${room.description}`,
                        start,
                        end,
                        room_id: room.id,
                    };
                });

                setEvents(formattedEvents);
            })
            .catch((error) => {
                console.error("API error:", error);
            });
    }, []);

    return (
        <>
            <Header />

            <div className="p-20 flex flex-column gap-4">
                <Role></Role>
                <Calendar
                    className="text-white"
                    localizer={localizer}
                    events={events}
                    onSelectEvent={handleEventClick}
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
