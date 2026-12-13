import { Link, useParams } from "react-router";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getBlogBySlug } from "../utils/blogs";
import "./blogs.css";

export default function BlogPost() {
  const { slug } = useParams();
  const post = getBlogBySlug(slug);

  if (!post) {
    return (
      <div className="blogs">
        <Link className="blog-back" to="/blogs">
          ← Back to Blogs
        </Link>
        <h1>Post not found</h1>
        <p className="blogs-empty">
          The requested blog post could not be found.
        </p>
      </div>
    );
  }

  return (
    <div className="blogs">
      <div className="blog-post-nav">
        <Link className="blog-back" to="/blogs">
          ← Back to Blogs
        </Link>
        <div className="blog-card-meta">
          {post.date && <span>{post.date}</span>}
          <span>{post.readingTime} min read</span>
        </div>
      </div>

      <article className="markdown-body">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {post.content}
        </ReactMarkdown>
      </article>
    </div>
  );
}
