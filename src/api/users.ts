import axios from "axios";

const API_BASE = "https://jsonplaceholder.typicode.com";

export const fetchUsers = async () => {
  const res = await axios.get(`${API_BASE}/users`);
  return res.data;
};

export const fetchTodosByUser = async (userId: number) => {
  const res = await axios.get(`${API_BASE}/todos`, { params: { userId } });
  return res.data;
};
