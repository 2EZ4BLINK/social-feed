import { useState } from "react";
import PostCard from "./components/PostCard";
import PostForm from "./components/PostForm";
import { usePosts } from "./hooks/usePosts";
import { useUsers } from "./hooks/useUsers";

const App = () => {
  const [page, setPage] = useState(1);

  const { users } = useUsers();

  const limit = 10;

  const { posts, loading, error, totalPages, fetchPosts } = usePosts(
    page,
    limit,
  );

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  if (loading) {
    return <p>Loading posts...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <h1>Social Feed</h1>

      <PostForm onPostRefetch={fetchPosts} users={users} />

      {posts.length === 0 ? (
        <p>No posts yet.</p>
      ) : (
        posts.map((post) => (
          <PostCard key={post.id} post={post} onPostRefetch={fetchPosts} />
        ))
      )}

      {totalPages > 0 && (
        <div>
          <button
            onClick={() => setPage((currentPage) => currentPage - 1)}
            disabled={page === 1}
          >
            Previous
          </button>

          {pages.map((pageNumber) => (
            <button
              key={pageNumber}
              onClick={() => setPage(pageNumber)}
              disabled={page === pageNumber}
            >
              {pageNumber}
            </button>
          ))}

          <button
            onClick={() => setPage((currentPage) => currentPage + 1)}
            disabled={page === totalPages}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
