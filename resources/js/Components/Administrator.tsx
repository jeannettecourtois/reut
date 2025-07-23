import axios from "axios";
import { usePage } from "@inertiajs/react";

const Administrator = () =>{
    type AuthUser = {
            id?: string;
            status?: string;
        };
    const { auth } = usePage().props as unknown as { auth: AuthUser }

        if(auth.status === "PRESIDENT" || auth.status === "BDE" || auth.status === "PAE" || auth.status === "VICE_PRESIDENT"){
            return (
            <div className="flex justify-center items-center h-screen">
                <h1 className="text-3xl font-bold">Bienvenue Administrateur</h1>
            </div>
            );
        } else {
            return (
                <div className="flex flex-column justify-center items-center bg-pink-1 m-5 p-3 rounded-lg">
                    <h1 className="text-2xl text-white font-bold">Devenir administrateur?</h1>
                    <div className="flex flex-column gap-2 p-3">
                        <div>
                            <p className="text-white">Pour devenir administrateur, vous devez être membre du BDE, PAE ou Président.</p>
                        </div>
                        <form>
                            <div className="input flex flex-column gap-2">
                                <label className="text-white">Entrez votre nom:</label>
                                <input type="name" placeholder="Votre nom" className="p-2 rounded-lg" />
                            </div>
                             <div className="input flex flex-column gap-2">
                                <label  className="text-white">Entrez votre prénom:</label>
                                <input type="firstname" placeholder="Votre prénom" className="p-2 rounded-lg" />
                            </div>
                             <div className="input flex flex-column gap-2">
                                <label className="text-white">Entrez votre email:</label>
                                <input type="email" placeholder="Votre email" className="p-2 rounded-lg" />
                            </div>
                            <div className="input flex flex-column gap-2">
                                <label className="text-white">Entrez votre rol:</label>
                                
                            </div>
                            <div className="input flex flex-column gap-2">
                                <label className="text-white">Entrez votre association:</label>
                                
                            </div>
                        </form>


                    </div>

                </div>
            );
        }
    
}

export default Administrator;