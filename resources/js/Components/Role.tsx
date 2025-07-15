import { usePage } from "@inertiajs/react";

const Role = () => {
    const { auth } = usePage().props;
    console.log(auth);
    const statusLabels = {
        NON_MEMBRE: "Non membre d'une association",
        MEMBRE: "Membre d'une association",
        PRESIDENT: "Président",
        PAE: "Responsable PAE",
        POLES: "Membre des pôles",
        BDE: "Membre du BDE",
    };
     
    return (
        
        <div>
            // @ts-ignore
            <p className="text-white">
                Statut: {(auth && statusLabels[auth.status] ) || "Indéfini"} 
            </p>
        </div>
    );
};

export default Role;
