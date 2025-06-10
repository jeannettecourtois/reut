import React from "react";
const Header = () =>{
    return (
        <>
        {/* Navbar*/}
        <nav className="navbar navbar-expand-lg bg-body fixed-top">
    <div className="container-fluid">
      <button
        data-mdb-collapse-init
        className="navbar-toggler"
        type="button"
        data-mdb-target="#navbarExample01"
        aria-controls="navbarExample01"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <i className="fas fa-bars"></i>
      </button>
      <div className="collapse navbar-collapse" id="navbarExample01">
        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
          <li className="nav-item">
            <a className="nav-link" href="./">RéUT</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#">Mes réservations</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#">Partie Administrative</a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
        </>
    );
};

export default Header;