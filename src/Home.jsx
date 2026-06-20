import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllPosts } from "./api";

const fmt = (dateStr) => {
if (!dateStr) return "";
return new Date(dateStr).toLocaleDateString("en-US", {
month: "short",
day: "numeric",
year: "numeric",
});
};

const initials = (name = "") =>
name
? name
.split(" ")
.slice(0, 2)
.map((w) => w?.[0]?.toUpperCase())
.join("")
: "U";

export default function Home() {
const [posts, setPosts] = useState([]);
const [loading, setLoading] = useState(true);
const navigate = useNavigate();

useEffect(() => {
getAllPosts()
.then((data) => setPosts(Array.isArray(data) ? data : []))
.catch(console.error)
.finally(() => setLoading(false));
}, []);

return ( <main className="home"> <section className="hero"> <div> <p className="hero-eyebrow">Est. 2025</p>

```
      <h1 className="hero-title">
        Where Ideas<br /><em>Find Their Voice</em>
      </h1>

      {/* ✅ TEXT OVERLAY */}
      <div className="text-overlay">
        <p>
          Unfiltered thoughts, sharp opinions, and stories worth staying up late for.
        </p>
      </div>
    </div>

    {/* ✅ STATS SECTION WITH OVERLAY */}
    <div className="hero-stat">
      <div className="stat-item stats-overlay">
        <div className="stat-number">{posts.length}</div>
        <div className="stat-label">Published Stories</div>
      </div>

      <div className="stat-item stats-overlay">
        <div className="stat-number">
          {
            new Set(
              posts.map((p) => p?.authorUsername || "Anonymous")
            ).size
          }
        </div>
        <div className="stat-label">Contributors</div>
      </div>
    </div>
  </section>

  <div className="section-header">
    <h2 className="section-title">Latest Stories</h2>
    <div className="section-line"></div>
  </div>

  {loading ? (
    <div className="loading">Loading stories…</div>
  ) : posts.length === 0 ? (
    <div className="empty-state">
      <h3>No stories yet</h3>
      <p>Be the first to write something worth reading.</p>
    </div>
  ) : (
    <div className="posts-grid">
      {posts.map((post) => (
        <article
          key={post.id}
          className="post-card"
          onClick={() => navigate(`/post/${post.id}`)}
        >
          <div className="post-card-meta">
            <span className="post-card-tag">Essay</span>
            <span className="post-card-date">
              {fmt(post?.createdAt)}
            </span>
          </div>

          <h2 className="post-card-title">
            {post?.title || "Untitled"}
          </h2>

          <p className="post-card-excerpt">
            {post?.content || "No content available"}
          </p>

          <div className="post-card-footer">
            <div className="post-card-author">
              <div className="author-avatar">
                {initials(post?.authorUsername)}
              </div>

              <span className="author-name">
                {post?.authorUsername || "Anonymous"}
              </span>
            </div>

            <span className="read-arrow">Read →</span>
          </div>
        </article>
      ))}
    </div>
  )}
</main>


);
}
