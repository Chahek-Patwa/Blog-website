import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getPostById, deletePost } from "./api";

const fmt = (dateStr) => {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};

// ✅ SAFE initials
const initials = (name = "") =>
  name
    ? name
        .split(" ")
        .slice(0, 2)
        .map((w) => w?.[0]?.toUpperCase())
        .join("")
    : "U";

export default function PostDetail({ user }) {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    getPostById(id)
      .then((data) => setPost(data || null))
      .catch(() => navigate("/"))
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Delete this story permanently?")) return;

    setDeleting(true);
    try {
      await deletePost(id);
      navigate("/");
    } catch (err) {
      alert(err.message);
      setDeleting(false);
    }
  };

  if (loading) return <div className="loading">Loading…</div>;
  if (!post) return <div className="empty-state">Post not found</div>;

  const isOwner =
    user &&
    (user.username === post?.authorUsername ||
      user.id === post?.authorId);

  return (
    <main className="post-detail">
      <button className="back-link" onClick={() => navigate("/")}>
        ← Back to Stories
      </button>

      <header className="post-detail-header">
        <p className="post-detail-tag">Essay</p>

        {/* ✅ SAFE */}
        <h1 className="post-detail-title">
          {post?.title || "Untitled"}
        </h1>

        <div className="post-detail-info">
          <div className="detail-author">
            <div className="author-avatar">
              {initials(post?.authorUsername)}
            </div>

            <div>
              <div className="detail-author-name">
                {post?.authorUsername || "Anonymous"}
              </div>
            </div>
          </div>

          <span className="detail-sep">·</span>
          <span className="detail-date">
            {fmt(post?.createdAt)}
          </span>
        </div>
      </header>

      <div className="post-detail-body">
        {post?.content || "No content available"}
      </div>

      {isOwner && (
        <div className="post-delete-btn">
          <button
            className="btn-danger"
            onClick={handleDelete}
            disabled={deleting}
          >
            {deleting ? "Deleting…" : "Delete Story"}
          </button>
        </div>
      )}
    </main>
  );
}