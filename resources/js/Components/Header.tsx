import React from "react";
import Logo from "./Logo";
const Header = () => {
    return (
    <header className="bg-pink p-5">
      <Logo></Logo>
      <h1 className="text-3xl font-bold underline">Couleur personnalisée 🎨</h1>
    </header>
  );
};

export default Header;
