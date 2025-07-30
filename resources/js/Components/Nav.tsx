import { Link } from "@inertiajs/react"; //il faut utiliser les composants NavLink d'Inertia
import "bootstrap-icons/font/bootstrap-icons.css";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePage } from "@inertiajs/react";
import InitialsAvatar from "./InitialsAvatar";

const NavLinks = () => {
    type AuthUser = {
        name?: string;
        surname?: string;
    };
    const { auth } = usePage().props as unknown as { auth: AuthUser };
    return (
        <>
            <div className="flex gap-1">
                <i className="bi bi-list-check"></i>
                <Link href="/reservations">Mes Réservations</Link>
            </div>
            <div className="flex gap-1">
                <i className="bi bi-book"></i>
                <Link href="/admin">Partie administrateur</Link>
            </div>
            <div className="flex items-center gap-2">
                {/* <div className="relative inline-flex items-center justify-center w-10 h-10 overflow-hidden bg-pink-5 rounded-full">
                    <span className="font-medium text-white">
                        {auth?.surname[0]}
                        {auth?.name[0]}
                    </span>
                </div> */}
                <a href="https://auth.assos.utc.fr/logout">Se déconnecter</a>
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
                    <button onClick={toggleNavbar}>
                        {isOpen ? <X /> : <Menu />}
                    </button>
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
