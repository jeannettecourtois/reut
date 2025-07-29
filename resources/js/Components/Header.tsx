import React from "react";
import Logo from "./Logo";
import Nav from "./Nav";
const Header = () => {
    return (
    <header className="bg-blue-1 text-white sticky top-0 z-[20] mx-auto flex w-full items-center flex-wrap justify-between p-8">
      <a href="/"><Logo></Logo></a>
      <Nav></Nav>
    </header>
  );
};

export default Header;
