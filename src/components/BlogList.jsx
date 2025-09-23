import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const API_URL = "https://blog-post-backend-z44y.onrender.com"; // Adjust as needed

const BlogList = () => {
  const [blogs, setBlogs] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    fetchBlogs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/blog?page=${page}&limit=10`, {
        credentials: "include",
      });
      const data = await res.json();

      if (res.ok) {
        setBlogs(data.blogs || []);
        setTotalPages(data.totalPages || 1);
      } else {
        console.error(
          "Failed to fetch blogs:",
          data.message || "Unknown error"
        );
      }
    } catch (err) {
      console.error("Error fetching blogs:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this blog?")) return;

    try {
      const res = await fetch(`${API_URL}/api/blog/${id}`, {
        method: "DELETE",
        credentials: "include",
      });

      if (res.ok) {
        fetchBlogs();
      } else {
        const data = await res.json();
        console.error("Delete failed:", data.message || "Unknown error");
      }
    } catch (err) {
      console.error("Error deleting blog:", err);
    }
  };

  if (loading) return <p>Loading blogs...</p>;

  return (
    <div>
      {/* Header with title and buttons */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">All Blogs</h1>

        <div className="flex gap-2">
          {!user ? (
            <button
              onClick={() => navigate("/login")}
              className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
            >
              Login
            </button>
          ) : (
            <button
              onClick={() => navigate("/create")}
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              Create Blog
            </button>
          )}
        </div>
      </div>

      {/* Blog list */}
      {blogs.length === 0 ? (
        <p>No blogs found.</p>
      ) : (
        blogs.map((blog) => (
          <div
            key={blog._id}
            className="border p-4 mb-4 rounded-md shadow hover:shadow-md transition"
          >
            <h2 className="text-xl font-semibold">{blog.title}</h2>
            <p className="mt-2">{blog.content.substring(0, 150)}...</p>
            <p className="text-gray-500 text-sm mt-1">
              {new Date(blog.createdAt).toLocaleDateString()}
            </p>

            {/* Delete button for author */}
            {user && blog.author === user.id && (
              <button
                onClick={() => handleDelete(blog._id)}
                className="text-red-600 mt-2 hover:underline"
              >
                Delete
              </button>
            )}
          </div>
        ))
      )}

      {/* Pagination */}
      {blogs.length > 0 && (
        <div className="flex justify-between mt-4 items-center">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="px-3 py-1 rounded bg-gray-200 disabled:opacity-50"
          >
            Prev
          </button>
          <span>
            Page {page} of {totalPages}
          </span>
          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="px-3 py-1 rounded bg-gray-200 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default BlogList;
