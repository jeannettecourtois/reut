import { useState } from "react";
import { Moon, Sun } from "lucide-react";

interface Props{
    userTheme : string;
}

const Theme = ({userTheme = "light"}:Props)=>{
    const [theme, setTheme] = useState("light");
    const toggleTheme = () => {
        const newTheme = theme === "light" ? "dark" : "light"
        setTheme(newTheme)
        document.documentElement.classList.toggle("dark" , newTheme === "dark");
    };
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