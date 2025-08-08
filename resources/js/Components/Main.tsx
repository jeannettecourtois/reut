import React from "react";

const Main = () => {
    return (
        <>
            <main className="p-5 flex flex-col gap-4">
                <section className="bg-gray-1 dark:bg-gray-2 flex justify-between gap-8 p-3 rounded-md dark:text-white">
                    <img
                        src="/reut.svg"
                        alt="Logo RéUT"
                        className="h-20 hidden md:block"
                    />
                    <div className="flex flex-col gap-3">
                        <h1 className="text-xl font-semibold">
                            Bienvenue sur RéUT!
                        </h1>
                        <div className="flex flex-col gap-1">
                            <p>
                                RéUT est une plateforme collaborative qui te
                                permet de réserver facilement des salles à l’UTC
                                pour tes activités (réunions, musique, danse,
                                art, etc.).
                            </p>
                            <p>
                                Que tu sois membre d’une association ou étudiant
                                non membre, RéUT te donne accès à différents
                                espaces adaptés à tes besoins !
                            </p>
                            <p>
                                Chaque réservation aide la communauté à mieux
                                organiser les activités de l’école, alors
                                n’hésite pas à utiliser RéUT, et à respecter les
                                créneaux pour que tout le monde en profite !
                            </p>
                        </div>

                        <div className="flex justify-center p-2">
                          <a href="/auth/login">
                            <button className=" text-white bg-pink-5 px-6 py-2 rounded-full hover:bg-pink-1 transition ">
                                Connecte-toi pour réserver une salle
                            </button>
                            </a>
                        </div>
                    </div>
                </section>
                <section className="bg-gray-1 dark:bg-gray-2 p-5 rounded-md flex flex-col gap-4 dark:text-white">
                    <h2 className="font-semibold">Le mot des auteurs</h2>
                    <div className="flex flex-col gap-1">
                        <p>RéUT est une application proposée par le SiMDE.</p>
                        <p>
                            Cette version a été développée par Jeannette Garea
                            Courtois, à l’aide de tous les membres de l’équipe,
                            dans le cadre d'une TZ-A suivie par M. BONNET.
                        </p>
                        <p>
                            Elle est basée sur les besoins spécifiques de la
                            plateforme RéUT pour faciliter la réservation de
                            salles par les étudiants de l'UTC.
                        </p>
                        <p>
                            En cas de bug, de question ou de proposition
                            d'amélioration, n'hésite pas à contacter le SiMDE
                            sur tes réseaux préférés !
                        </p>
                    </div>
                </section>
            </main>
        </>
    );
};

export default Main;
