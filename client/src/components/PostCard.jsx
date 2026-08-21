import { useState } from "react";

const PostCard = ({ post, onPostRefetch }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(post.content);
  const [error, setError] = useState("");

  const handleUpdate = async () => {
    try {
      setError("");

      const response = await fetch(
        `http://localhost:3000/api/posts/${post.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            user_id: post.user_id,
            content,
          }),
        },
      );

      if (!response.ok) {
        throw new Error("Failed to update post");
      }

      setIsEditing(false);
      await onPostRefetch();
    } catch (error) {
      setError(error.message);
    }
  };

  const handleDelete = async () => {
    try {
      setError("");

      const response = await fetch(
        `http://localhost:3000/api/posts/${post.id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            user_id: post.user_id,
          }),
        },
      );

      if (!response.ok) {
        throw new Error("Failed to delete post");
      }

      await onPostRefetch();
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div className="post-card">
      <h3>{post.author_name}</h3>

      {error && <p className="form-error">{error}</p>}

      {isEditing ? (
        <>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          <div className="post-actions">
            <button onClick={handleUpdate}>Save</button>

            <button
              onClick={() => {
                setContent(post.content);
                setIsEditing(false);
              }}
            >
              Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          <p>{post.content}</p>

          <div className="post-actions">
            <button onClick={() => setIsEditing(true)}>Edit</button>
            <button onClick={handleDelete}>Delete</button>
          </div>
        </>
      )}
    </div>
  );
};

export default PostCard;
