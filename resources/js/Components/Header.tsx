import React from "react";

const Header = () => {
  const liStyle = {
    display: "inline-block",
    width: "10%",
    padding: "0px 25px",
    backgroundSize: "46px",
  };

  return (
    <header style={{ backgroundColor: "#FFDAEA" }} className="shadow-md">
      <nav style={{padding : "20px"}}>
        <div>
          <ul
            style={{
              listStyleType: "none",
              width: "100%",
              padding: "0",
              margin: "0 auto 0 auto",
            }}
          >
            <img src="/reut.svg" alt="logoReut " style={{height : "40px"}}/>
            <li style={liStyle}>RéUT</li>
            <li style={liStyle}>
              <a
                href="#"
                style={{ textDecoration: "none", color: "black" }}
              >
                Mes réservations
              </a>
            </li>
            <li style={liStyle}>
              <a
                href="#"
                style={{ textDecoration: "none", color: "black" }}
              >
                Partie administrateur
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Header;


