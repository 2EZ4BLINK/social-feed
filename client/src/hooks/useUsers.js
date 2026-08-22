import { useEffect, useState } from "react";
import { getUsers } from "../services/userService";

export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  const fetchUsers = async () => {
    try {
      const data = await getUsers();

      setUsers(data.data);
      setError("");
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
