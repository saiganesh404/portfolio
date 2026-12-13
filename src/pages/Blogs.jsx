import { useState } from "react";
import { Link } from "react-router";
import { getAllBlogs } from "../utils/blogs";
import "./blogs.css";

export default function Blogs() {
  const [query, setQuery] = useState("");
  const posts = getAllBlogs();

  const filteredPosts = posts.filter((post) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q)
    );
  });

  return (
    <div className="blogs">
      <div className="blogs-header">
        <h1>Blogs</h1>
        {posts.length > 1 && (
          <input
            type="search"
            className="blogs-search"
            placeholder="Search posts..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search blog posts"
          />
        )}
      </div>

      {filteredPosts.length === 0 ? (
        <p className="blogs-empty">No blog posts found.</p>
      ) : (
        <div className="blogs-list">
          {filteredPosts.map((post) => (
            <article key={post.slug} className="blog-card">
              <div className="blog-card-meta">
                {post.date && <span>{post.date}</span>}
                <span>{post.readingTime} min read</span>
              </div>
              <h2>
                <Link to={`/blogs/${post.slug}`}>{post.title}</Link>
              </h2>
              {post.excerpt && <p className="blog-excerpt">{post.excerpt}</p>}
              <Link className="blog-read-more" to={`/blogs/${post.slug}`}>
                Read post →
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
