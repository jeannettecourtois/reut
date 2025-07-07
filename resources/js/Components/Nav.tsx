import { NavLink } from "react-router-dom";
import {Menu, X} from "lucide-react";
import {useState} from "react"; 

const NavLinks = () =>{
    return(
        <>
        <NavLink to="#">Mes Réservations</NavLink>
        <NavLink to="#"></NavLink>
        </>
    );
}; 



const Nav = () =>{
    const [isOpen, setIsOpen] = useState(false);
    const toggleNavBar = () =>{
        setIsOpen(!isOpen);
    }
    return(
        <nav className="w-1/3">
            <div className="hidden md:flex justify-between md:flex">
                <NavLinks />
            </div>
            <div className="md:hidden">
                <button onClick={toggleNavbar}>{isOpen ? <X /> : <Menu />}</button>
            </div>
        </nav>
    );
};

export default Nav;