import { useState } from "react";
import PostCard from "./components/PostCard";
import { usePosts } from "./hooks/usePosts";
import PostForm from "./components/PostForm";

const App = () => {
  const [page, setPage] = useState(1);

  const limit = 10;

  const { posts, loading, error, totalPages, fetchPosts } = usePosts(
    page,
    limit,
  );

  if (loading) {
    return <p>Loading posts...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (posts.length === 0) {
    return <p>No posts yet.</p>;
  }

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <div>
      <h1>Social Feed</h1>

      <PostForm onPostRefetch={fetchPosts} />

      {posts.map((post) => (
        <PostCard key={post.id} post={post} onPostRefetch={fetchPosts} />
      ))}

      <div>
        {pages.map((pageNumber) => (
          <button key={pageNumber} onClick={() => setPage(pageNumber)}>
            {pageNumber}
          </button>
        ))}
      </div>
    </div>
  );
};

export default App;
