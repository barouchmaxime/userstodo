import type { FC } from "react";

interface UserCardProps {
  id: number;
  name: string;
  username: string;
  isSelected: boolean;
  onSelect: () => void;
}

export const UserCard: FC<UserCardProps> = ({ id, name, username, isSelected, onSelect }) => {
  return (
    <div key={id} className={`card w-64 bg-base-100 shadow-md ${isSelected ? "border-4 border-primary" : ""}`}>
      <div className="card-body">
        <h2 className="card-title">{username}</h2>
        <p>{name}</p>
        <button className="btn btn-primary mt-2" onClick={onSelect}>
          Show TODOs
        </button>
      </div>
    </div>
  );
};
