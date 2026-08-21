import { useState } from "react";

const PostForm = ({ onPostRefetch, users }) => {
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
        throw new Error("Failed to create post");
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

  return (
    <form className="post-form" onSubmit={onSubmitForm}>
      <select value={userId} onChange={(e) => setUserId(e.target.value)}>
        <option value="">Select a user</option>

        {users.map((user) => (
          <option key={user.id} value={user.id}>
            {user.name}
          </option>
        ))}
      </select>

      <textarea
        placeholder="What's on your mind?"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      {error && <p className="form-error">{error}</p>}

      <button type="submit" disabled={loading}>
        {loading ? "Posting..." : "Post"}
      </button>
    </form>
  );
};

export default PostForm;
