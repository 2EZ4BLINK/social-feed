import { useState } from "react";

const PostCard = ({ post, onPostRefetch }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(post.content);

  const handleUpdate = async () => {
    try {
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
      console.error(error);
    }
  };

  return (
    <div>
      <h3>{post.author_name}</h3>

      {isEditing ? (
        <>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          <button onClick={handleUpdate}>Save</button>

          <button>Cancel</button>
        </>
      ) : (
        <>
          <p>{post.content}</p>

          <button onClick={() => setIsEditing(true)}>Edit</button>
        </>
      )}
    </div>
  );
};

export default PostCard;
