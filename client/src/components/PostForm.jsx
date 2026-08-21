import { useState } from "react";

const PostForm = ({ onPostRefetch }) => {
  const [userId, setUserId] = useState("");
  const [content, setContent] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmitForm = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const response = await fetch(`http://localhost:3000/api/posts`, {
        method: "POST",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify({
          user_id: userId,
          content,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create posts");
      }

      await onPostRefetch();

      setUserId("");
      setContent("");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <p>Loading posts...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <form onSubmit={onSubmitForm}>
      <input
        type="number"
        placeholder="User ID"
        value={userId}
        onChange={(e) => setUserId(e.target.value)}
      />
      <textarea
        placeholder="What's on your mind?"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      {error && <p>{error}</p>}
      <button type="submit" disabled={loading}>
        {loading ? "Posting..." : "Post"}
      </button>{" "}
    </form>
  );
};

export default PostForm;
