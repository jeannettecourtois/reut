import { usePage } from '@inertiajs/react'; //Thanks to UsePage, we can have access to the props from Laravel (AppServiceProvider)
//usePage is given by Inertia 

type AuthUser = {
  status?: keyof typeof statusLabels;
};

const statusLabels = {
  NON_MEMBER: "Non membre d'une association",
  MEMBER: "Membre d'une association",
  PRESIDENT: "Président",
  VICE_PRESIDENT: "Vice-président",
  PAE: "Responsable PAE",
  POLES: "Membre des pôles",
  BDE: "Membre du BDE",
};

const Role = () => {
  const { auth } = usePage().props as unknown as { auth: AuthUser };

  return (
    <div className=''>
      <p className="text-black">
        Statut: {statusLabels[auth.status ?? "NON_MEMBER"] || "Indéfini" }
      </p>
    </div>
  );
};

export default Role;

