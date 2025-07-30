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
    const [requests, setRequests] = useState([]);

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
    useEffect(() => {
        axios
            .get("http://127.0.0.1:8000/api/admin-requests")
            .then((response) => {
                const requests = response.data;
                console.log("Requests:", requests);
                setRequests(requests);
            })
            .catch((error) => {
                console.error("Error fetching admin requests:", error);
            });
    }, []);
    const acceptAdminRequest = (request: any) => {
        Swal.fire({
            title: "Accepter la demande ?",
            text: "Êtes-vous sûr de vouloir accepter cette demande ?",
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Accepter",
            cancelButtonText: "Annuler",
        }).then((result) => {
            if (result.isConfirmed) {
                axios
                    .patch(
                        `http://127.0.0.1:8000/api/admin-requests/${request.id}`,
                        {
                            decision: "ACCEPTED",
                        }
                    )
                    .then(() => {
                        // ensuite on met à jour le statut de l’étudiant
                        return axios.patch(
                            `http://127.0.0.1:8000/api/students/${request.student_id}`,
                            {
                                status: request.status_requested,
                            }
                        );
                    })
                    .then(() => {
                        Swal.fire(
                            "Succès",
                            "La demande a été acceptée",
                            "success"
                        );
                        setRequests((prev) =>
                            prev.filter((r: any) => r.id !== request.id)
                        );
                    })
                    .catch((error) => {
                        Swal.fire(
                            "Erreur",
                            "Impossible d'accepter la demande",
                            "error"
                        );
                        console.error("Error accepting admin request:", error);
                    });
            }
        });
    };

    const rejectAdminRequest = (request: any) => {
        Swal.fire({
            title: "Rejeter la demande ?",
            text: "Êtes-vous sûr de vouloir rejeter cette demande ?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Rejeter",
            cancelButtonText: "Annuler",
        }).then((result) => {
            if (result.isConfirmed) {
                axios
                    .patch(
                        `http://127.0.0.1:8000/api/admin-requests/${request.id}`,
                        {
                            decision: "REJECTED",
                        }
                    )
                    .then(() => {
                        Swal.fire(
                            "Rejetée",
                            "La demande a été rejetée.",
                            "success"
                        );
                        setRequests((prev) =>
                            prev.filter((r: any) => r.id !== request.id)
                        );
                    })
                    .catch((error) => {
                        Swal.fire(
                            "Erreur",
                            "Impossible de rejeter la demande",
                            "error"
                        );
                        console.error("Error rejecting admin request:", error);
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
                <div className="flex items-center justify-center">
                    <h1 className="text-4xl text-black m-5 font-bold">
                        Partie Administrateur
                    </h1>
                </div>

                <div className="flex flex-col bg-white m-3 p-6 gap-6 justify-center items-center rounded-xl text-white">
                    <div className="bg-white text-black p-4 rounded-lg w-full text-center">
                        <p className="mt-2 text-2xl font-medium">
                            Accepter ou refuser les demandes de réservation de
                            salle
                        </p>
                    </div>

                    {reservations
                        .filter(
                            (res: any) =>
                                res.status !== "confirmed" &&
                                res.status !== "canceled"
                        )
                        .map((res: any) => (
                            <div
                                key={res.id}
                                className="w-full max-w-3xl bg-gray-1 p-6 rounded-xl shadow flex justify-between items-center gap-5  text-black"
                            >
                                <p>
                                    <span className="text-pink-5 font-semibold">
                                        Étudiant:
                                    </span>{" "}
                                    {res.student.surname} {res.student.name}
                                </p>
                                <p>
                                    <span className="text-pink-5 font-semibold">
                                        Description:
                                    </span>{" "}
                                    {res.description}
                                </p>
                                <p>
                                    <span className="text-pink-5 font-semibold">
                                        Heure de début:
                                    </span>{" "}
                                    {res.start_time}
                                </p>
                                <p>
                                    <span className="text-pink-5 font-semibold">
                                        Heure de fin:
                                    </span>{" "}
                                    {res.end_time}
                                </p>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => acceptRecervation(res)}
                                        className="bg-green-500 hover:bg-green-600 transition text-white font-semibold px-4 py-2 rounded-lg shadow"
                                    >
                                        Accepter
                                    </button>
                                    <button
                                        onClick={() => cancelReservation(res)}
                                        className="bg-red-500 hover:bg-red-600 transition text-white font-semibold px-4 py-2 rounded-lg shadow"
                                    >
                                        Annuler Réservation
                                    </button>
                                </div>
                            </div>
                        ))}

                    <div className="bg-white text-black p-4 rounded-lg w-full text-center mt-6">
                        <p className="text-2xl font-semibold">
                            Demandes pour devenir administrateur ou membre d'une
                            association
                        </p>
                    </div>

                    {requests
                        .filter(
                            (request: any) =>
                                request.decision !== "ACCEPTED" &&
                                request.decision !== "REJECTED"
                        )
                        .map((request: any) => (
                            <div
                                key={request.id}
                                className="w-full max-w-3xl bg-gray-1 p-5 rounded-xl shadow flex flex-wrap justify-between items-center gap-4 text-black"
                            >
                                <p>
                                    <span className="text-pink-5 font-semibold">
                                        Étudiant:
                                    </span>{" "}
                                    {request.student?.surname}{" "}
                                    {request.student?.name}
                                </p>
                                <p>
                                    <span className="text-pink-5 font-semibold">
                                        Rôle demandé:
                                    </span>{" "}
                                    {request.status_requested}
                                </p>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() =>
                                            acceptAdminRequest(request)
                                        }
                                        className="bg-green-500 hover:bg-green-600 transition text-white font-semibold px-4 py-2 rounded-lg shadow"
                                    >
                                        Accepter
                                    </button>
                                    <button
                                        onClick={() =>
                                            rejectAdminRequest(request)
                                        }
                                        className="bg-red-500 hover:bg-red-600 transition text-white font-semibold px-4 py-2 rounded-lg shadow"
                                    >
                                        Rejeter
                                    </button>
                                </div>
                            </div>
                        ))}
                </div>
            </>
        );
    } else {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="flex flex-col gap-2 justify-center items-center bg-gray-1 m-5 p-3 rounded-lg max-w-xl w-full">
                    <div className="text-center">
                    <h1 className="text-2xl text-pink-5 font-bold">
                        Devenir administrateur ou membre d'une asssociation?
                    </h1>
                    </div>
                    <div className="flex flex-column gap-4 p-3">
                        <div>
                            <p className="text-black font-semibold">
                                Pour devenir administrateur, vous devez être
                                membre du BDE, PAE ou Président.
                            </p>
                        </div>
                        <form className="flex flex-column gap-4">
                            <div className="input flex flex-column gap-2">
                                <label className="text-black">
                                    Entrez votre nom:
                                </label>
                                <input
                                    type="name"
                                    placeholder="Votre nom"
                                    className="p-2 rounded-lg"
                                />
                            </div>
                            <div className="input flex flex-column gap-2">
                                <label className="text-black">
                                    Entrez votre prénom:
                                </label>
                                <input
                                    type="firstname"
                                    placeholder="Votre prénom"
                                    className="p-2 rounded-lg"
                                />
                            </div>
                            <div className="input flex flex-column gap-2">
                                <label className="text-black">
                                    Entrez votre email:
                                </label>
                                <input
                                    type="email"
                                    placeholder="Votre email"
                                    className="p-2 rounded-lg"
                                />
                            </div>
                            <div className="input flex flex-column gap-2">
                                <label className="text-black">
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
                                </select>
                            </div>
                            <div className="input flex flex-column gap-2">
                                <label className="text-black">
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
                            className="text-white p-2  m-2 rounded-full bg-pink-5 hover:bg-pink-1 transition duration-500"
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
