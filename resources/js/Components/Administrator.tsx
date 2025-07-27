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
                            status: "ACCEPTED",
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
                            status: "REJECTED",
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
                <div className="flex flex-column bg-pink-2 m-3 gap-4 justify-center items-center rounded-lg text-white">
                    <h1 className="text-3xl">Bienvenue Administrateur</h1>

                    <p className="font-semibold text-xl">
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
                                        <strong>Étudiant:</strong>{" "}
                                        {res.student.surname} {res.student.name}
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
                    <p className="font-semibold text-xl">
                        Demandes pour devenir administrateur ou membre d'une
                        association
                    </p>
                    {requests
                        .filter(
                            (request: any) =>
                                request.status !== "ACCEPTED" &&
                                request.status !== "REJECTED"
                        )
                        .map((request: any) => {
                            return (
                                <div
                                    key={request.id}
                                    className="flex m-2 gap-3 p-3 bg-gray-800 rounded-lg"
                                >
                                    
                                    <p>
                                        <strong>Étudiant:</strong>{" "}
                                        {request.student?.surname}{" "}
                                        {request.student?.name}
                                    </p>

                                    <p>
                                        <strong>Rôle demandé:</strong>{" "}
                                        {request.status_requested}
                                    </p>
                                    <button
                                        onClick={() =>
                                            acceptAdminRequest(request)
                                        }
                                        className="bg-green-500 text-white p-2 rounded"
                                    >
                                        Accepter
                                    </button>
                                    <button
                                        onClick={() =>
                                            rejectAdminRequest(request)
                                        }
                                        className="bg-red-500 text-white p-2 rounded"
                                    >
                                        Rejeter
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
