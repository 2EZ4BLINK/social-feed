import { useState } from "react";
import PostCard from "./components/PostCard";
import PostForm from "./components/PostForm";
import { usePosts } from "./hooks/usePosts";
import LoginForm from "./components/LoginForm";
import { jwtDecode } from "jwt-decode";
import RegisterForm from "./components/RegisterForm";

const App = () => {
  const [page, setPage] = useState(1);
  const [token, setToken] = useState("");
  const [showRegister, setShowRegister] = useState(false);

  const currentUser = token ? jwtDecode(token) : null;

  const limit = 10;

  const { posts, loading, error, totalPages, fetchPosts } = usePosts(
    page,
    limit,
  );

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  if (loading) {
    return <p className="loading-state">Loading posts...</p>;
  }

  if (error) {
    return <p className="error-state">{error}</p>;
  }

  if (!token) {
    return showRegister ? (
      <RegisterForm onShowLogin={() => setShowRegister(false)} />
    ) : (
      <LoginForm
        onLogin={setToken}
        onShowRegister={() => setShowRegister(true)}
      />
    );
  }

  const handleLogout = () => {
    setToken("");
  };

  return (
    <main className="app">
      <div className="feed">
        <div className="feed-header">
          <h1 className="social">Social Feed</h1>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>

        <PostForm onPostRefetch={fetchPosts} token={token} />

        {posts.length === 0 ? (
          <p className="empty-state">No posts yet.</p>
        ) : (
          posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onPostRefetch={fetchPosts}
              token={token}
              currentUserId={currentUser.id}
            />
          ))
        )}

        {totalPages > 0 && (
          <div className="pagination">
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
    </main>
  );
};

export default App;
