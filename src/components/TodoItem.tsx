import type { FC } from "react";

interface TodoItemProps {
  title: string;
  completed: boolean;
  onToggle: () => void;
}

export const TodoItem: FC<TodoItemProps> = ({ title, completed, onToggle }) => (
  <div className="flex items-center gap-2 p-2">
    <input
      type="checkbox"
      checked={completed}
      onChange={onToggle} 
      className="checkbox checkbox-primary"
    />
    <span className={completed ? "line-through text-gray-400" : ""}>{title}</span>
  </div>
);
