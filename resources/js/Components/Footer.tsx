import React from "react";

const Footer = () => {
    return (
        <footer className="bg-body-tertiary text-center text-lg-start">
            <div className="container p-4">
                <div className="row">
                    <div className="col-lg-3 col-md-6 mb-4 mb-md-0">
                        <h5 className="text-uppercase mb-0">Le BDE</h5>

                        <ul className="list-unstyled" style = {{listStyleType:"none"}}>
                            <li>
                                <a href="#!" className="text-body">
                                    bde@assos.utc.fr
                                </a>
                            </li>
                            <li>
                                <a href="#!" className="text-body">
                                    Roger Delacom 
                                </a>
                            </li>
                            <li>
                                <a href="#!" className="text-body">
                                    bde_utc
                                </a>
                            </li>
                            <li>
                                <a href="#!" className="text-body">
                                    Salle BF E101
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div className="col-lg-3 col-md-6 mb-4 mb-md-0">
                        <h5 className="text-uppercase">Le SIMDE</h5>

                        <ul className="list-unstyled mb-0">
                            <li>
                                <a href="#!" className="text-body">
                                    simde@assos.utc.fr
                                </a>
                            </li>
                            <li>
                                <a href="#!" className="text-body">
                                    Jessy Mde
                                </a>
                            </li>
                            <li>
                                <a href="#!" className="text-body">
                                    <i className="bi bi-instagram"></i>
                                    simde_utc
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div className="col-lg-3 col-md-6 mb-4 mb-md-0">
                        <h5 className="text-uppercase mb-0">RéUT</h5>

                        <ul className="list-unstyled">
                            <li>
                                <a href="#!" className="text-body">
                                    Mentions légales
                                </a>
                            </li>
                            <li>
                                <a href="#!" className="text-body">
                                    Politiques de confidentialité
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="text-center p-3">
                <p>Réu’Ut est développé et maintenu par le SiMDE (Service Informatique de la Maison Des Etudiants). </p>
                <a className="text-body" href="https://assos.utc.fr/">
                    © 2025 Bureau Des Etudiants de l’UTC
                </a>
            </div>
        </footer>
    );
};
export default Footer;
