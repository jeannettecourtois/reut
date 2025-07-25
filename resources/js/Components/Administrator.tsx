import axios from "axios";
import { usePage } from "@inertiajs/react";
import React, { useState } from "react";
import { useEffect } from "react";
const Administrator = () => {
    const [status, setStatus] = useState("");
    const [association, setAssociation] = useState("");

    type AuthUser = {
        id?: string;
        status?: string;
    };
    const { auth } = usePage().props as unknown as { auth: AuthUser };

    useEffect(() =>{
        axios.get("http://127.0.0.1:8000/api/associations").then((response) =>{
            const associations = response.data;
            // Do something with the associations if needed
            console.log(associations);
        }).catch((error) =>{
            console.error("Error: ", error);
        })
    })

    if (
        auth.status === "PRESIDENT" ||
        auth.status === "BDE" ||
        auth.status === "PAE" ||
        auth.status === "VICE_PRESIDENT"
    ) {
        return (
            <div className="flex justify-center items-center h-screen">
                <h1 className="text-3xl font-bold">Bienvenue Administrateur</h1>
            </div>
        );
    } else {
        return (
            <div className="flex justify-center items-center min-h-screen">
            <div className="flex flex-col justify-center items-center bg-pink-1 m-5 p-3 rounded-lg max-w-xl w-full">
                <h1 className="text-2xl text-white font-bold">
                    Devenir administrateur?
                </h1>
                <div className="flex flex-column gap-2 p-3">
                    <div>
                        <p className="text-white">
                            Pour devenir administrateur, vous devez être membre
                            du BDE, PAE ou Président.
                        </p>
                    </div>
                    <form>
                        <div className="input flex flex-column gap-2">
                            <label className="text-white">
                                Entrez votre nom:
                            </label>
                            <input
                                type="name"
                                placeholder="Votre nom"
                                className="p-2 rounded-lg"
                            />
                        </div>
                        <div className="input flex flex-column gap-2">
                            <label className="text-white">
                                Entrez votre prénom:
                            </label>
                            <input
                                type="firstname"
                                placeholder="Votre prénom"
                                className="p-2 rounded-lg"
                            />
                        </div>
                        <div className="input flex flex-column gap-2">
                            <label className="text-white">
                                Entrez votre email:
                            </label>
                            <input
                                type="email"
                                placeholder="Votre email"
                                className="p-2 rounded-lg"
                            />
                        </div>
                        <div className="input flex flex-column gap-2">
                            <label className="text-white">
                                Entrez votre rôle:
                            </label>
                            <select
                                className="p-2 rounded-lg"
                                value={status}
                                onChange={(e) => setStatus(e.target.value)}
                            >
                                <option value="">
                                    -- Sélectionnez un rôle --
                                </option>
                                <option value="PRESIDENT">Président</option>
                                <option value="BDE">BDE</option>
                                <option value="PAE">PAE</option>
                                <option value="VICE_PRESIDENT">
                                    Vice-Président
                                </option>
                                <option value="MEMBER">Membre</option>
                                <option value="NON_MEMBER">Non Membre</option>
                            </select>
                        </div>
                        <div className="input flex flex-column gap-2">
                            <label className="text-white">
                                Entrez votre association:
                            </label>
                            <select
                                className="p-2 rounded-lg"
                                value={association}
                                onChange={(e) => setAssociation(e.target.value)}
                            >
                                <option value="">
                                    -- Sélectionnez une association --
                                </option>
                                <option value="BDE">BDE</option>
                            </select>
                        </div>
                        <button>Faire demande</button>
                    </form>
                </div>
            </div>
            </div>
        );
    }
};

export default Administrator;
