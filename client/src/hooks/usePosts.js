import { useEffect, useState } from "react";
import { getPosts } from "../services/postService";

export const usePosts = (page, limit) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [totalPages, setTotalPages] = useState(0);

  const fetchPosts = async () => {
    try {
      setLoading(true);

      const data = await getPosts(page, limit);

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
