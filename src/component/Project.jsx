import { Link } from "react-router"
import "./project.css"

export default function Project({image, title, description, gh_link, blogSlug}){
    const imageEl = <img src={image} alt={title} loading="lazy" />

    return(
        <div className="project">
            {gh_link ? (
                <a className="project-image-link" href={gh_link} target="_blank" rel="noopener noreferrer" aria-label={`Open ${title}`}>
                    {imageEl}
                </a>
            ) : blogSlug ? (
                <Link className="project-image-link" to={`/blogs/${blogSlug}`} aria-label={`Read ${title} blog`}>
                    {imageEl}
                </Link>
            ) : (
                imageEl
            )}
            <div className="project-info">
                {gh_link ? (
                    <a href={gh_link} target="_blank" rel="noopener noreferrer"><h3>{title}</h3></a>
                ) : blogSlug ? (
                    <Link to={`/blogs/${blogSlug}`}><h3>{title}</h3></Link>
                ) : (
                    <h3>{title}</h3>
                )}
                <p>{description}</p>
                <div className="project-links">
                    {gh_link && (
                        <a href={gh_link} target="_blank" rel="noopener noreferrer">GitHub →</a>
                    )}
                    {blogSlug && (
                        <Link to={`/blogs/${blogSlug}`}>Read blog →</Link>
                    )}
                </div>
            </div>
        </div>
    )
}
