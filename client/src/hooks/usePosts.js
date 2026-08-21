import { useEffect, useState } from "react";

export const usePosts = (page, limit) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `http://localhost:3000/api/posts?page=${page}&limit=${limit}`,
        );

        console.log("response: ", response);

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

    fetchPosts();
  }, [page, limit]);

  return {
    posts,
    loading,
    error,
    totalPages,
  };
};
