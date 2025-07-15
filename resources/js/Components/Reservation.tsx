const Reservation = () =>{
    return(
        <>
        <section className="flex flex-column gap-1 p-5 ">
            <h1 className="text-white">Mes Réservation</h1>
            <div className="bg-pink-2 px-6 py-2">
                <p>Reservation numéro #</p>
            </div>
            <a href="/calendar"><button className="text-white px-1 py-2 rounded-full bg-pink-1">Faire une nouvelle réservation</button></a>
        </section>
        </>
    );
}

export default Reservation;