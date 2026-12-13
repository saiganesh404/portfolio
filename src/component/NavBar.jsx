import "./navbar.css"
import { Link, NavLink } from "react-router"
import { FaGithub, FaLinkedin, FaMailBulk } from "react-icons/fa"

export default function NavBar(){
    return(
        <nav className="navbar">
            <div className="navbar-left">
                <Link to="/"><h3>Sai Ganesh</h3></Link>
            </div>

            <div className="navbar-middle">
                <div className="sections">
                    <NavLink to="/about">About</NavLink>
                    <NavLink to="/skills">Skills</NavLink>
                    <NavLink to="/projects">Projects</NavLink>
                    <NavLink to="/blogs">Blogs</NavLink>
                </div>
            </div>

            <div className="navbar-right">
                <a href="https://github.com/saiganesh404" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub size={25}/></a>
                <a href="https://linkedin.com/in/saiganesh404" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin size={25}/></a>
                <a href="mailto:maramsaiganeshr@gmail.com" target="_blank" rel="noopener noreferrer" aria-label="Email"><FaMailBulk size={25}/></a>
            </div>
        </nav>
    )
}
