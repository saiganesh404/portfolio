import { Link } from "react-router"
import "./home.css"

export default function Home(){
    return(
        <div className="home">
            <h1>Maram Sai Ganesh Reddy</h1>
            <div>
                <h3>
                    AI & Robotics Engineer and Programming Member of{" "}
                    <a href="https://dreadnoughtrobotics.org" target="_blank" rel="noopener noreferrer">
                        &quot;Dreadnought Robotics&quot;
                    </a>
                </h3>
            </div>
            <div className="home-links">
                <Link to="/skills">Skills</Link> | <Link to="/projects">Projects</Link> | <Link to="/blogs">Blogs</Link>
            </div>
        </div>
    )
}
