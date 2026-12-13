import { useState } from "react"
import "./navbar.css"
import { Link, NavLink } from "react-router"
import { FaGithub, FaLinkedin, FaMailBulk, FaBars, FaTimes } from "react-icons/fa"

export default function NavBar(){
    const [menuOpen, setMenuOpen] = useState(false)

    const closeMenu = () => setMenuOpen(false)

    return(
        <nav className={`navbar${menuOpen ? " open" : ""}`}>
            <div className="navbar-top">
                <div className="navbar-left">
                    <Link to="/" onClick={closeMenu}><h3>Sai Ganesh</h3></Link>
                </div>
                <button
                    type="button"
                    className="navbar-toggle"
                    onClick={() => setMenuOpen((prev) => !prev)}
                    aria-expanded={menuOpen}
                    aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                >
                    {menuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
                </button>
            </div>

            <div className="navbar-middle">
                <div className="sections">
                    <NavLink to="/about" onClick={closeMenu}>About</NavLink>
                    <NavLink to="/skills" onClick={closeMenu}>Skills</NavLink>
                    <NavLink to="/projects" onClick={closeMenu}>Projects</NavLink>
                    <NavLink to="/blogs" onClick={closeMenu}>Blogs</NavLink>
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
