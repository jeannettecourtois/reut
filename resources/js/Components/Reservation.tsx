import axios from 'axios'; //for HTTP requests
import { set } from 'date-fns';
import React from 'react'; //for React components
import Swal from 'sweetalert2'; //for alert dialogs
//http://127.0.0.1:8000/api/reservations

async function fetchReservations() {
    const response = await axios.get("http://127.0.0.1:8000/api/reservations");
    
    return response.data;
}




const Reservation = () =>{
    //in oder to use asynchonous data, we have to use useState and useEffect hooks
    //useState allows us to stock data once they're ready
    const [reservation, setReservation] = React.useState([]);
    //an action once the components appers on the screen
    React.useEffect(() =>{
        async function loadData(){
            const data = await fetchReservations();
            setReservation(data);
            //setReservation(data) updates the reservation state
        }
        loadData();
    }, []); //empty array means this effect runs once when the component mounts
    //Problem 
    
    type ReservationType = {
        start_time: string;
        end_time: string;
        status: string;
        description: string;
        id: number;
        room_id: number;
    };

    //button click handler to cancel a reservation
    const handleCancelReservation = (res: ReservationType) => {
        
                Swal.fire({
                    title: "Annuler la réservation ?",
                    text: "Êtes-vous sûr de vouloir annuler cette réservation ?",
                    icon: "warning",
                    showCancelButton: true,
                    confirmButtonText: "Annuler Réservation",
                    cancelButtonText: "Annuler",
                }).then((result) => {
                    if (result.isConfirmed){
                        axios.delete(`http://127.0.0.1:8000/api/reservations/${res.id}`).then(() =>{
                            Swal.fire(
                                                        "Réservation annulée avec succès !",
                                                        "Votre réservation a été annulée.",
                                                        "success"
                                                    );
                        }).catch((error) => {
                            Swal.fire("Erreur", "Impossible d'annuler la réservation", "error");
                            console.error("Error cancelling reservation:", error);
                        })

                        axios
                            .patch(
                                "http://127.0.0.1:8000/api/rooms/" +
                                    res.room_id,
                                {
                                    is_available: true, 
                                }
                            ).then(() => {
                                console.log("Room availability updated successfully");
                            }).catch((error) => {
                                console.error("Error updating room availability:", error);
                            });
                        
                    }
                    });
    }
   
    
    return(
        
        <>
        <section className="flex flex-column p-5 justify-center items-center">
            <h1 className="text-white p-5 text-3xl">Mes Réservation</h1>
            <div className="flex flex-column items-center justify-center gap-1 p-5">
                {
                    reservation.map((res: ReservationType, index) => {
                        return(
                            <div className='flex gap-4 p-5' key={index}>
                            <details className='bg-pink-2 p-2 text-black rounded-lg'>
                            <summary>Reservation {index + 1}</summary>
                            <p>Heure du début {res.start_time}</p>
                            <p>Heure du début {res.end_time}</p>
                            <p>Statut: {res.status}</p>
                            <summary>{res.description}</summary>
                            <button onClick={()=>{handleCancelReservation(res)}} className="text-white p-2  ml-12 rounded-full bg-pink-1">Annuler Réservation</button>
                            </details>
                            </div>
                        );
                    })
                }
            </div>
            <a href="/calendar"><button className="text-white p-2 rounded-full bg-pink-1">Faire une nouvelle réservation</button></a>
        </section>
        </>
    );
}




export default Reservation;