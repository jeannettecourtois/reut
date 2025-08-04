import { useState } from "react";
import { Moon, Sun } from "lucide-react";
import { usePage } from "@inertiajs/react";
import axios from "axios";
import { useEffect } from "react";

interface Props{
    userTheme : Number;
}

const Theme = ({userTheme = 0}:Props)=>{

    type AuthUser = {
        id: string,
        dark_theme?: Number;
    };
    const { auth } = usePage().props as unknown as { auth: AuthUser };
    const [theme, setTheme] = useState(userTheme === 0 ? "light" : "dark");
    const toggleTheme = () => {
        const newTheme = theme === "light" ? "dark" : "light";
        axios.patch(`http://127.0.0.1:8000/api/students/${auth.id}/dark_theme`, {
            dark_theme: newTheme === "dark" ? 1 : 0
        }).then(() =>{

        }).catch((error)=>{
            console.log("Error: " + error);
        })
        setTheme(newTheme)
        document.documentElement.classList.toggle("dark" , newTheme === "dark");
    };
    useEffect(()=>{
        document.documentElement.classList.toggle("dark", theme === "dark");
    }, [theme])
    return(
        <>
        {/* <div className="h-full flex items-center justify-center flex-col gap-4 transition-all ease-in-out">

        </div> */}
        <button onClick={toggleTheme} className="rounded-full p-1 mr-2 shadow-md shadow-purple-400 cursor-pointer text-gray-600 hover:text-purple-400 transition-all ease-in-out dark:bg-white dark:shadow-amber-400 dark:hover:text-amber-400">
            {
                theme === "light" ? <Moon></Moon> : <Sun></Sun>
            }
            
        </button>
        <div className="dark:text-pink-5">
                {
                    theme === "light" ? "Changer de thème ☾" : "Changer de thème ☀︎"
                }
            </div>
        </>
    );
}
export default Theme;