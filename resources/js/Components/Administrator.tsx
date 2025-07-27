import axios from "axios";
import { usePage } from "@inertiajs/react";
import React, { use, useState } from "react";
import { useEffect } from "react";
import Swal from "sweetalert2"; //for alert dialogs
const Administrator = () => {
    const [status, setStatus] = useState("");
    const [associations, setAssociations] = useState<Associations>([]);
    const [association, setAssociation] = useState(0);
    const [reservations, setReservations] = useState([]);

    type AuthUser = {
        id?: string;
        status?: string;
    };
    const { auth } = usePage().props as unknown as { auth: AuthUser };
    type Associations = {
        id: number;
        name: string;
    }[];
    console.log(auth.id);
    useEffect(() => {
        axios
            .get("http://127.0.0.1:8000/api/associations")
            .then((response) => {
                const associations = response.data;
                // Do something with the associations if needed
                setAssociations(associations);
                console.log(associations);
            })
            .catch((error) => {
                console.error("Error: ", error);
            });
    }, []);

    //handle form submission
    const submitRequest = () => {
        Swal.fire({
            title: "Soumettre demande ?",
            text: "Êtes-vous de vouloir soumettre votre demande ?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Soumettre demande",
            cancelButtonText: "Soumettre",
        }).then((result) => {
            if (result.isConfirmed) {
                axios
                    .post("http://127.0.0.1:8000/api/admin-requests", {
                        status_requested: status,
                        student_id: auth.id,
                        association_id: association,
                        note: `Demande pour devenir ${status}`,
                    })
                    .then(() => {
                        Swal.fire(
                            "Demande soumise avec succès !",
                            "Votre demande a été envoyée.",
                            "success"
                        );
                    })
                    .catch((error) => {
                        Swal.fire(
                            "Erreur",
                            "Impossible d'envoyer votre demande",
                            "error"
                        );
                        console.error("Error sending request:", error);
                    });
            }
        });
    };
    useEffect(() => {
        axios
            .get("http://127.0.0.1:8000/api/reservations")
            .then((response) => {
                const reservations = response.data;
                console.log("Reservations: ", reservations);
                setReservations(reservations);
            })
            .catch((error) => {
                console.error("Error fetching reservations:", error);
            });
    }, []); //empty array means this effect runs once when the component mounts

    type ReservationType = {
        id: number;
        room_id: number;
        status: string;
    };

    //Accept reservation
    const acceptRecervation = (res: any) => {
        Swal.fire({
            title: "Accepter la réservation ?",
            text: "Êtes-vous sûr de vouloir accepter cette réservation ?",
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Accepter",
            cancelButtonText: "Annuler",
        }).then((result) => {
            if (result.isConfirmed) {
                axios
                    .patch(`http://127.0.0.1:8000/api/reservations/${res.id}`, {
                        status: "confirmed",
                    })
                    .then(() => {
                        Swal.fire(
                            "Réservation acceptée !",
                            "La réservation a été acceptée.",
                            "success"
                        );
                        //Update the reservation state
                        setReservations((prevReservations) =>
                            prevReservations.filter(
                                (r: ReservationType) => r.status !== "confirmed"
                            )
                        );
                    })
                    .catch((error) => {
                        Swal.fire(
                            "Erreur",
                            "Impossible d'accepter la réservation",
                            "error"
                        );
                        console.error("Error accepting reservation:", error);
                    });
            }
        });
    };
    //cancel reservation
    const cancelReservation = (res: ReservationType) => {
        Swal.fire({
            title: "Annuler la réservation ?",
            text: "Êtes-vous sûr de vouloir annuler cette réservation ?",
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Accepter",
            cancelButtonText: "Annuler",
        }).then((result) => {
            if (result.isConfirmed) {
                axios
                    .patch(`http://127.0.0.1:8000/api/reservations/${res.id}`, {
                        status: "canceled",
                    })
                    .then(() => {
                        Swal.fire(
                            "Réservation annulée !",
                            "La réservation a été annulée.",
                            "success"
                        );
                        //Update the reservation state
                        setReservations((prevReservations) =>
                            prevReservations.filter(
                                (r: ReservationType) => r.id !== res.id
                            )
                        );
                    })
                    .catch((error) => {
                        Swal.fire(
                            "Erreur",
                            "Impossible d'annuler la réservation",
                            "error"
                        );
                        console.error("Error canceling reservation:", error);
                    });
            }
        });
    };

    if (
        auth.status === "PRESIDENT" ||
        auth.status === "BDE" ||
        auth.status === "PAE" ||
        auth.status === "VICE_PRESIDENT"
    ) {
        return (
            <>
                <div className="flex flex-column bg-pink-2 m-3 gap-4 justify-center items-center rounded-lg text-white">
                    <h1 className="text-3xl">Bienvenue Administrateur</h1>

                    <p>
                        Accepter ou refuser les demandes de réservation de salle
                    </p>
                    {reservations
                        .filter(
                            (res: any) =>
                                res.status !== "confirmed" &&
                                res.status !== "canceled"
                        )
                        .map((res: any) => {
                            return (
                                <div
                                    key={res.id}
                                    className="flex m-2 gap-3 p-3 bg-gray-800 rounded-lg"
                                >
                                    <p>
                                        <strong>Réservation ID:</strong>{" "}
                                        {res.id}
                                    </p>
                                    <p>
                                        <strong>Étudiant:</strong>{" "}
                                        {res.student?.first_name}{" "}
                                        {res.student?.last_name}
                                    </p>

                                    <p>
                                        <strong>Salle:</strong> {res.room_id}
                                    </p>
                                    <p>
                                        <strong>Description:</strong>{" "}
                                        {res.description}
                                    </p>
                                    <p>
                                        <strong>Heure de début:</strong>{" "}
                                        {res.start_time}
                                    </p>
                                    <p>
                                        <strong>Heure de fin:</strong>{" "}
                                        {res.end_time}
                                    </p>
                                    <button
                                        onClick={() => acceptRecervation(res)}
                                        className="bg-green-500 text-white p-2 rounded"
                                    >
                                        Accepter
                                    </button>
                                    <button
                                        onClick={() => cancelReservation(res)}
                                        className="bg-red-500 text-white p-2 rounded"
                                    >
                                        Annuler Réservation
                                    </button>
                                </div>
                            );
                        })}
                </div>
            </>
        );
    } else {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="flex flex-col justify-center items-center bg-pink-1 m-5 p-3 rounded-lg max-w-xl w-full">
                    <h1 className="text-2xl text-white font-bold">
                        Devenir administrateur?
                    </h1>
                    <div className="flex flex-column gap-2 p-3">
                        <div>
                            <p className="text-white">
                                Pour devenir administrateur, vous devez être
                                membre du BDE, PAE ou Président.
                            </p>
                        </div>
                        <form>
                            <div className="input flex flex-column gap-2">
                                <label className="text-white">
                                    Entrez votre nom:
                                </label>
                                <input
                                    type="name"
                                    placeholder="Votre nom"
                                    className="p-2 rounded-lg"
                                />
                            </div>
                            <div className="input flex flex-column gap-2">
                                <label className="text-white">
                                    Entrez votre prénom:
                                </label>
                                <input
                                    type="firstname"
                                    placeholder="Votre prénom"
                                    className="p-2 rounded-lg"
                                />
                            </div>
                            <div className="input flex flex-column gap-2">
                                <label className="text-white">
                                    Entrez votre email:
                                </label>
                                <input
                                    type="email"
                                    placeholder="Votre email"
                                    className="p-2 rounded-lg"
                                />
                            </div>
                            <div className="input flex flex-column gap-2">
                                <label className="text-white">
                                    Entrez votre rôle:
                                </label>
                                <select
                                    className="p-2 rounded-lg"
                                    value={status}
                                    onChange={(e) => setStatus(e.target.value)}
                                >
                                    <option value="">
                                        -- Sélectionnez un rôle --
                                    </option>
                                    <option value="PRESIDENT">Président</option>
                                    <option value="BDE">BDE</option>
                                    <option value="PAE">PAE</option>
                                    <option value="VICE_PRESIDENT">
                                        Vice-Président
                                    </option>
                                    <option value="MEMBER">Membre</option>
                                    <option value="NON_MEMBER">
                                        Non Membre
                                    </option>
                                </select>
                            </div>
                            <div className="input flex flex-column gap-2">
                                <label className="text-white">
                                    Entrez votre association:
                                </label>
                                <select
                                    className="p-2 rounded-lg"
                                    value={association}
                                    onChange={(e) =>
                                        setAssociation(Number(e.target.value))
                                    }
                                >
                                    <option value="">
                                        -- Sélectionnez une association --
                                    </option>

                                    {associations.map((a: any) => {
                                        return (
                                            <option key={a.id} value={a.id}>
                                                {a.name}
                                            </option>
                                        );
                                    })}
                                </select>
                            </div>
                        </form>
                        <button
                            onClick={() => {
                                submitRequest();
                            }}
                            className="text-white p-2  m-2 rounded-full bg-pink-2"
                        >
                            Faire demande
                        </button>
                    </div>
                </div>
            </div>
        );
    }
};

export default Administrator;
