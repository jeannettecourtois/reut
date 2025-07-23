const Map = () => {
    return (
        <>
            <main className="p-4">
                <section className="bg-pink-4 text-black flex flex-col gap-3 p-4 rounded-md">
                    <div>
                    <h1 className="font-bold text-2xl">
                        PLAN DU SITE
                    </h1>
                    <p className="italic">Dernière mise à jour le 23 juillet 2025.</p>
                    </div>
                    <p>L'objectif du plan du site est de fournir une liste structurée de toutes les pages disponibles sur le site.</p>
                    <ul className="list-disc pl-6">
                        <a href="/"><li>Page d'accueil</li></a>
                        <a href="/reservations"><li>Réservations des salles</li></a>
                        <a href="/legal-notice"><li>Mentions légales</li></a>
                        <a href="/privacy-policies"><li>Politique de confidentialité</li></a>
                        <a href="/sitemap"><li>Plan du site XML</li></a>
                        <a href="#"><li>Partie Administrateur</li></a>
                        <a href="#"><li>Demande pour devenir administrateur</li></a>
                    </ul>
                </section>
            </main>
        </>
    );
};

export default Map;
