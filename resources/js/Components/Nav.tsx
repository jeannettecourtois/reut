import { Link } from "@inertiajs/react"; //il faut utiliser les composants NavLink d'Inertia
import "bootstrap-icons/font/bootstrap-icons.css";
import {Menu, X} from "lucide-react";
import {useState} from "react";
const NavLinks = () => {
    return (
        <>
            <div className="flex gap-1">
                <i className="bi bi-list-check"></i>
                <Link href="/reservations">Mes Réservations</Link>
                <i className="bi bi-book"></i>
            </div>
            <div>
                <Link href="/admin">Partie administrateur</Link>
            </div>
            <div>
              <Link href="/auth/logout">Se déconnecter</Link>
            </div>
        </>
    );
};

const Nav = () => {
    const [isOpen, setIsOpen] = useState(false);
  

  const toggleNavbar = () => {
    setIsOpen(!isOpen);
  };

    return (
        <>
        <nav className="flex w-1/3 justify-end">
        <div className="hidden w-full justify-between md:flex">
          <NavLinks />
        </div>
        <div className="md:hidden">
          <button onClick={toggleNavbar}>{isOpen ? <X /> : <Menu />}</button>
        </div>
      </nav>
      {isOpen && (
        <div className="flex basis-full flex-col items-center">
            <NavLinks></NavLinks>
        </div>
      )}
        </>
    );
};

export default Nav;
