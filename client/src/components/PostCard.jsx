const PostCard = ({ post }) => {
  return (
    <div>
      <h3>{post.author_name}</h3>
      <p>{post.content}</p>
    </div>
  );
};

export default PostCard;
