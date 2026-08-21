import { useEffect, useState } from "react";

export const usePosts = (page, limit) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [totalPages, setTotalPages] = useState(0);

  const fetchPosts = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        `http://localhost:3000/api/posts?page=${page}&limit=${limit}`,
      );

      if (!response.ok) {
        throw new Error("Failed to fetch posts");
      }

      const data = await response.json();

      setPosts(data.data);
      setTotalPages(data.pagination.totalPages);
      setError("");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [page, limit]);

  return {
    posts,
    loading,
    error,
    totalPages,
    fetchPosts,
  };
};
