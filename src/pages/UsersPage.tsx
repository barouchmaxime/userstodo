import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchUsers, fetchTodosByUser } from "../api/users";
import { UserCard } from "../components/UserCard";
import { TodoItem } from "../components/TodoItem";
import { Filter } from "../components/Filter";
import { useNavigate, useParams } from "react-router-dom";

export const UsersPage = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id?: string }>();

  const [selectedUserId, setSelectedUserId] = useState<number | null>(id ? parseInt(id) : null);
  const [hideCompleted, setHideCompleted] = useState<boolean>(() => {
    try {
      const saved = sessionStorage.getItem("hideCompleted");
      return saved === "true";
    } catch {
      return false;
    }
  });
  const [localTodos, setLocalTodos] = useState<any[]>([]);

  // Fetch users
  const { data: users } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });

  // Fetch todos uniquement si un user est sélectionné
  const { data: todos } = useQuery({
    queryKey: ["todos", selectedUserId],
    queryFn: () => fetchTodosByUser(selectedUserId!),
    enabled: !!selectedUserId,
  });

  // Synchroniser l'URL et le state
  useEffect(() => {
    if (id) setSelectedUserId(parseInt(id));
  }, [id]);

  useEffect(() => {
    if (todos) {
      setLocalTodos(todos.map((t: any) => ({ ...t })));
    } else {
      setLocalTodos([]);
    }
  }, [todos]);

  useEffect(() => {
    const savedFilter = sessionStorage.getItem("hideCompleted");
    if (savedFilter !== null) {
      setHideCompleted(savedFilter === "true");
    }
  }, []);

  useEffect(() => {
    sessionStorage.setItem("hideCompleted", hideCompleted.toString());
  }, [hideCompleted]);

  const handleSelectUser = (userId: number) => {
    setSelectedUserId(userId);
    setHideCompleted(false); // reset filter
    navigate(`/users/${userId}`);
  };


  const handleToggleTodo = (todoId: number) => {
    setLocalTodos(prev =>
      prev.map(todo =>
        todo.id === todoId ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Users</h1>
      <div className="flex flex-wrap gap-4">
        {users?.map((user: any) => (
          <UserCard
            key={user.id}
            id={user.id}
            name={user.name}
            username={user.username}
            isSelected={selectedUserId === user.id}
            onSelect={() => handleSelectUser(user.id)}
          />
        ))}
      </div>

      {selectedUserId && todos && (
        <div className="mt-6">
          <h2 className="text-xl font-semibold mb-2">TODOs for {users?.find(u => u.id === selectedUserId)?.name}</h2>
          <Filter hideCompleted={hideCompleted} onToggle={() => setHideCompleted(!hideCompleted)} />
          <div className="mt-4 flex flex-col gap-2">
            {localTodos
              .filter(todo => !hideCompleted || !todo.completed)
              .map(todo => (
                <TodoItem
                  key={todo.id}
                  title={todo.title}
                  completed={todo.completed}
                  onToggle={() => handleToggleTodo(todo.id)}
                />
              ))}
          </div>
        </div>
      )}
    </div>
  );
};
