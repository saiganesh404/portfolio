import { Link } from "react-router"
import "./project.css"

export default function Project({image, title, description, gh_link, blogSlug}){
    return(
        <div className="project">
            <img src={image} alt={title} loading="lazy" />
            <div className="project-info">
                {gh_link ? (
                    <a href={gh_link} target="_blank" rel="noopener noreferrer"><h3>{title}</h3></a>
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
