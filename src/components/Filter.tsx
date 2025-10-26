import type { FC } from "react";

interface FilterProps {
  hideCompleted: boolean;
  onToggle: () => void;
}

export const Filter: FC<FilterProps> = ({ hideCompleted, onToggle }) => (
  <label className="flex items-center gap-2 mt-4">
    <input type="checkbox" checked={hideCompleted} onChange={onToggle} className="checkbox checkbox-primary" />
    Hide completed
  </label>
);
