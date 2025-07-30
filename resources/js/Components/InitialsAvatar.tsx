import React from "react";

type Props = {
  name: string;
  surname: string;
  size?: number;
};

const InitialsAvatar: React.FC<Props> = ({ name, surname, size = 40 }) => {
  const initials = `${name?.charAt(0) || ""}${surname?.charAt(0) || ""}`.toUpperCase();

  return (
    <div
      className="rounded-full bg-pink-2 text-white font-bold flex items-center justify-center"
      style={{ width: size, height: size, fontSize: size / 2 }}
    >
      {initials}
    </div>
  );
};

export default InitialsAvatar;
