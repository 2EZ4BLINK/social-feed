import { useState } from "react";
import { deletePost, updatePost } from "../services/postService";

const PostCard = ({ post, onPostRefetch, token, currentUserId }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(post.content);
  const [error, setError] = useState("");

  const handleUpdate = async () => {
    try {
      setError("");

      await updatePost(post.id, content, token);

      setIsEditing(false);
      await onPostRefetch();
    } catch (error) {
      setError(error.message);
    }
  };

  const handleDelete = async () => {
    try {
      setError("");

      await deletePost(post.id, token);

      await onPostRefetch();
    } catch (error) {
      setError(error.message);
    }
  };

  console.log("currentUserId: ", currentUserId);
  console.log("post.user_id : ", post.user_id);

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

          {currentUserId === post.user_id && (
            <div className="post-actions">
              <button onClick={() => setIsEditing(true)}>Edit</button>
              <button onClick={handleDelete}>Delete</button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default PostCard;
