const Confidentiality = () => {
    return (
        <>
            <main className="p-4">
                <section className="bg-pink-4 dark:bg-gray-2 dark:text-white flex flex-col gap-3 p-4 rounded-md">
                    <h1 className="font-bold text-2xl dark:text-white">POLITIQUE DE CONFIDENTIALITÉ</h1>
                    <p>Date de dernière mise à jour : 22/07/2025</p>
                    <p>
                        Le texte ci-dessous a pour but de décrire la politique
                        de protection des données renseignées sur le site
                        actuel, RéUT.
                    </p>
                    <p>Données collectées</p>
                    <p>
                        Lorsque vous vous connectez à RéUT, vous devez passer
                        par le portail d'authentification SiMDE (OAuth), qui
                        utilise lui-même le portail d'authentification UTC
                        (CAS). Cette authentification permet au site RéUT de
                        collecter et stocker les données utilisateur suivantes :
                    </p>
                    <p>Nom et Prénom Adresse Email de l’UTC (xxx@xxx.utc.fr)</p>
                    <p>
                        Ces informations sont nécessaires pour associer un
                        document déposé sur RéUT à un utilisateur spécifique :
                        le propriétaire.
                    </p>
                    <p>
                        Une fois sur le site, les préférences utilisateur
                        listées ci-dessous sont enregistrées par le système :
                    </p>
                    <ul className="list-disc pl-6">
                    <li>Le thème (sombre/clair)</li>
                    <li>La langue</li>
                    </ul>
                    <p className="italic">Sous-traitants au sens du RGPD pour ce traitement</p>
                    <ul className="list-disc pl-6">
                        <li>Eliot DEWULF, président du SiMDE</li> 
                        <li>Quentin BOYER, vice-président du SiMDE</li>
                    </ul>
                    <p className="italic">SiMDE et administrateurs</p>
                    <p>
                        L'ensemble des services est hébergé sur l'infrastructure
                        du SiMDE, commission du BDE-UTC.
                    </p>
                    <p>
                        Les administrateurs de RéUT sont des membres bénévoles
                        du SiMDE. Pour consulter la liste des administrateurs,
                        vous pouvez contacter le SiMDE à l’adresse
                        simde@assos.utc.fr
                    </p>
                    <p>
                        Les administrateurs de RéUT ont un accès total aux
                        données stockées.
                    </p>
                    <p>
                        Pour des questions de maintenance et de sécurité, les
                        administrateurs peuvent consulter et rectifier les
                        données collectées.
                    </p>
                    <p>
                        Conformément à la loi informatique et libertés du 6
                        janvier 1978, et au Règlement Général sur la Protection
                        des Données (RGPD), vous disposez d'un droit de
                        consultation, de rectification et de suppression des
                        informations vous concernant. Pour cela, vous pouvez
                        contacter le SiMDE à l'adresse simde@assos.utc.fr
                    </p>
                    <p className="font-semibold">Cookies</p>
                    <p>
                        Ce site n'utilise pas de traceur. Les seuls cookies
                        utilisés servent à maintenir la session en cours.
                    </p>
                </section>
            </main>
        </>
    );
};

export default Confidentiality;
