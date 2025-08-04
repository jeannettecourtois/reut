import { Link } from "@inertiajs/react"; //il faut utiliser les composants NavLink d'Inertia
import "bootstrap-icons/font/bootstrap-icons.css";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePage } from "@inertiajs/react";
import Theme from "./Theme";
// Remove the flag-icon-css import from here. Import it in your main entry file instead.


const NavLinks = () => {
    type AuthUser = {
        name?: string;
        surname?: string;
        dark_theme?: Number;
    };
    const { auth } = usePage().props as unknown as { auth: AuthUser };
    //console.log(auth);
    const initials = `${auth?.surname?.[0] ?? ""}${auth?.name?.[0] ?? ""}`;
    const [dropDownOpen, setDropDownEvent] = useState(false);
    const [language, setLanguage] = useState("fr");
    const clickOnDropDown = () => {
        setDropDownEvent(!dropDownOpen);
    };
    if (auth == undefined) {
        return (
            <>
                <div className="flex ml-auto gap-2">
                    <i className="bi bi-person"></i>
                    <a href="/auth/login">Se connecter</a>
                </div>
            </>
        );
    } else {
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
                
                <button
                    onClick={() => clickOnDropDown()}
                    className="relative inline-flex items-center justify-center w-10 h-10 overflow-hidden bg-pink-5 rounded-full"
                >
                    {initials}
                </button>
                {dropDownOpen && (
                    <div className="absolute right-5 mt-10 w-64 bg-white text-black shadow rounded-lg  p-4 z-50 space-y-4 text-sm">
                        {/* Language */}
                        <div className="flex items-center justify-between">
                            <button onClick={() => setLanguage("fr")} className={language === "fr" ? "opacity-100" : "opacity-50"}>fr</button>
                            <button onClick={() => setLanguage("en")} className={language === "en" ? "opacity-100" : "opacity-50"}>en</button>
                        </div>

                        {/* Theme */}
                        <div className="flex items-center gap-2">
                            <Theme userTheme={auth.dark_theme ?? 0}></Theme>
                        </div>

                        {/* Room reservation */}
                        <div>
                            <Link
                                href="/calendar"
                                className="flex items-center gap-2 hover:text-pink-5"
                            >
                                <i className="bi bi-calendar-plus"></i>
                                Réserver une salle
                            </Link>
                        </div>

                        {/* Login or Logout*/}
                        <div>
                            {auth ? (
                                <a
                                    href="https://auth.assos.utc.fr/logout"
                                    className="flex items-center gap-2 hover:text-pink-5"
                                >
                                    <i className="bi bi-box-arrow-right "></i>Se
                                    déconnecter
                                </a>
                            ) : (
                                <a
                                    href="/auth/login"
                                    className="flex items-center gap-2 hover:underline"
                                >
                                    <i className="bi bi-box-arrow-in-right"></i>
                                    Se connecter
                                </a>
                            )}
                        </div>
                    </div>
                )}
            </>
        );
    }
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
