import { useEffect, useState } from "react";

export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  const fetchUsers = async () => {
    try {
      const response = await fetch(`http://localhost:3000/api/users`);

      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }

      const userData = await response.json();

      setUsers(userData.data);
    } catch (error) {
      setError(error.message);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return {
    fetchUsers,
    users,
    error,
  };
};
