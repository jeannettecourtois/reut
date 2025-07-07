import React from "react";
import Logo from "./Logo";
import Nav from "./Nav";
const Header = () => {
    return (
    <header className="bg-pink-4 sticky top-0 z-20 mx-auto flex w-full items-center justify-between">
      <Logo></Logo>
      <Nav></Nav>
    </header>
  );
};

export default Header;
