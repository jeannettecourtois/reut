import React, { use, useEffect, useState } from "react";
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

type EventType = {
    title: string;
    start: Date;
    end: Date;
    room_id: number; // ou string selon ton backend
    is_available?: boolean; // Optional, used to track availability
};

type DayName =
    | "Sunday"
    | "Monday"
    | "Tuesday"
    | "Wednesday"
    | "Thursday"
    | "Friday"
    | "Saturday";

// Setup localizer for the calendar (date-fns)
const localizer = dateFnsLocalizer({
    format,
    parse,
    startOfWeek: () => startOfWeek(new Date(), { weekStartsOn: 1 }), // Start week on Monday
    getDay,
    locales,
});

const CalendarPage = () => {
    //function that transforms days into a format compatible with the calendar

    function getNextDayforDay(dayName: DayName) {
        const dayMap: Record<DayName, number> = {
            Sunday: 0,
            Monday: 1,
            Tuesday: 2,
            Wednesday: 3,
            Thursday: 4,
            Friday: 5,
            Saturday: 6,
        };
        const today = new Date();
        const todayDay = today.getDay(); // 0, 1, ..., 6
        const dayToAdd = (dayMap[dayName] - todayDay + 7) % 7; // Calculate days to add
        const nextDay = new Date(today); //a copy of today
        nextDay.setDate(today.getDate() + dayToAdd); //we get the next Day
        return dayToAdd == 0 ? today : nextDay; // If today is the day, return today, else return the next day
    }
    type AuthUser = {
        id?: string;
        status?: string; // Assuming status is a string, adjust as necessary
        dark_theme?: Number;
    };
    const { auth } = usePage().props as unknown as { auth: AuthUser };
    //console.log(auth);
    const [events, setEvents] = useState<EventType[]>([]);

    const handleEventClick = (event: EventType) => {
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
                console.log("event =", event.title);
                axios
                    .post("http://127.0.0.1:8000/api/reservations", {
                        date: event.start.toISOString().split("T")[0],
                        student_id: auth.id,
                        description: event.title,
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
                        //Delete the event from the calendar

                        axios
                            .patch(
                                "http://127.0.0.1:8000/api/rooms/" +
                                    event.room_id,
                                {
                                    is_available: false, // <-- c’est ça qu’il manquait !
                                }
                            )
                            .then(() => {
                                // On met à jour localement l’état du calendrier
                                setEvents((prevEvents) =>
                                    prevEvents.filter(
                                        (e) => e.room_id !== event.room_id
                                    )
                                );
                            })
                            .catch((error) => {
                                console.error(
                                    "Error updating room availability:",
                                    error
                                );
                            });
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
                if (auth.status === "NON_MEMBER") {
                    const data = response.data.filter(
                        (room: any) =>
                            room.is_available &&
                            (room.type === "art" ||
                                room.type === "music" ||
                                room.type === "danse")
                    ); // Filter rooms that are available
                    //console.log
                    console.log("API response:", data);
                    const now = new Date();

                    // Transform each room entry into a calendar event
                    const formattedEvents = data.map(
                        (room: any, index: number) => {
                            // Simulate date using index to avoid same-day collisions
                            const theDay = getNextDayforDay(room.available_day);
                            const dayString = theDay
                                .toISOString()
                                .split("T")[0]; // "2025-07-16"
                            const start = new Date(
                                `${dayString}T${room.available_from}`
                            );
                            const end = new Date(
                                `${dayString}T${room.available_to}`
                            );

                            end.setHours(end.getHours()); // Adjust end time to match the start time's hour

                            return {
                                title: `${room.type} Room - ${room.name} - ${room.description}`,
                                start,
                                end,
                                room_id: room.id,
                            };
                        }
                    );

                    setEvents(formattedEvents);
                } else {
                    const data = response.data.filter(
                        (room: any) => room.is_available
                    ); // Filter rooms that are available
                    //console.log
                    console.log("API response:", data);
                    const now = new Date();

                    // Transform each room entry into a calendar event
                    const formattedEvents = data.map(
                        (room: any, index: number) => {
                            // Simulate date using index to avoid same-day collisions
                            const theDay = getNextDayforDay(room.available_day);
                            const dayString = theDay
                                .toISOString()
                                .split("T")[0]; // "2025-07-16"
                            const start = new Date(
                                `${dayString}T${room.available_from}`
                            );
                            const end = new Date(
                                `${dayString}T${room.available_to}`
                            );

                            end.setHours(end.getHours()); // Adjust end time to match the start time's hour

                            return {
                                title: `${room.type} Room - ${room.name} - ${room.description}`,
                                start,
                                end,
                                room_id: room.id,
                            };
                        }
                    );

                    setEvents(formattedEvents);
                }
            })
            .catch((error) => {
                console.error("API error:", error);
            });
    }, []);
    const TheBackgroundColor = auth.dark_theme === 0 ? "white" : "black";

    return (
        <>
            <Header />

            <div className="p-20 flex flex-column gap-4 dark:bg-black-2">
                <Role></Role>
                <Calendar
                    className="text-black"
                    localizer={localizer}
                    events={events} //We can see all the events here
                    onSelectEvent={handleEventClick}
                    startAccessor="start"
                    endAccessor="end"
                    style={{ height: 500, backgroundColor: "white" }}
                    eventPropGetter={(event) => {
                        const backgroundColor =
                            event.title.split(" ")[0] === "music" ||
                            event.title.split(" ")[0] === "danse" ||
                            event.title.split(" ")[0] === "art"
                                ? "violet"
                                : event.title.split(" ")[0] === "MDE"
                                ? "lightblue"
                                : event.title.split(" ")[0] === "PAE"
                                ? "brown"
                                : event.title.split(" ")[0] === "PVDC"
                                ? "orange"
                                : event.title.split(" ")[0] === "PSEC"
                                ? "green"
                                : "gray";
                        return {
                            style: {
                                backgroundColor,
                                color: "black",
                                borderRadius: "5px",
                                padding: "5px",
                                border: "none",
                            },
                        };
                    }}
                />
            </div>
            <Footer />
        </>
    );
};

export default CalendarPage;
