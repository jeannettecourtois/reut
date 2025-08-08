const Legal = () => {
    return (
        <>
            <main className="p-4">
                <section className="bg-pink-4 dark:text-white flex flex-col gap-3 p-4 rounded-md dark:bg-gray-2 dark:text-white">
                    <h1 className="font-bold text-2xl">MENTIONS LÉGALES</h1>
                    <p className="font-semibold">
                        Présentation du service et des parties prenantes
                    </p>
                    <p>
                        Ce site est un service fourni par le Service
                        informatique de la Maison Des Étudiants (SiMDE),
                        commission du BDE-UTC, destiné aux membres de
                        l’Université de Technologie de Compiègne.
                    </p>
                    <p>
                        L'utilisation par les membres de l'UTC se fait
                        conformément aux différents textes en vigueur,
                        comprenant notamment la charte informatique de l'UTC.
                    </p>
                    <p>
                        Ce site est développé et maintenu par des bénévoles du
                        SiMDE, tant que ce dernier est en activité.
                    </p>
                    <p className="italic">BDE-UTC</p>
                    <div>
                        <p>
                            Bureau des étudiants de l'Université de Technologie
                            de Compiègne
                        </p>
                        <p>Sigle officiel: BDE-UTC</p>
                        <p>Siret: 39777672500012</p>
                        <p>Siège social:</p>
                        <p>UTC - Centre Benjamin Franklin</p>
                        <p>MDE</p>
                        <p>BDE-UTC</p>
                        <p>Rue Roger Couttolenc</p>
                        <p>60200 Compiègne</p>
                        <p>Téléphone: +33 3 44 23 44 23</p>
                    </div>
                    <p className="font-semibold">
                        Droits et obligations des utilisateurs
                    </p>
                    <p>
                        En utilisant le site RéUT, l’utilisateur consent à ce
                        que ses données soient collectées, stockées, conservées
                        et traitées par le SiMDE.
                    </p>
                </section>
            </main>
        </>
    );
};

export default Legal;
