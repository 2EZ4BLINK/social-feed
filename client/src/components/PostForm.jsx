import { useState } from "react";
import { createPost } from "../services/postService";

const PostForm = ({ onPostRefetch, users, token }) => {
  const [content, setContent] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmitForm = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      await createPost(content, token);
      await onPostRefetch();

      setContent("");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="post-form" onSubmit={onSubmitForm}>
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
