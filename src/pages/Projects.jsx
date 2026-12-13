import "./projects.css"
import Project from "./../component/Project"
import RoboReach from "./../assets/projects/robo_reach.png"
import Mira from "../assets/projects/mira_cropped.png"

const PROJECTS = [
    {
        id: "robo-reach",
        image: RoboReach,
        title: "Pick and Place Robot",
        description: "Robot built for Robo Reach IITB Techfest Hyderabad",
        gh_link: "",
        blogSlug: "pick_and_place_robot",
    },
    {
        id: "mira",
        image: Mira,
        title: "Mira",
        description: "Contributing to Autonomous Underwater Vehicle",
        gh_link: "https://github.com/saiganesh404/mira",
        blogSlug: "",
    },
]

export default function Projects(){
    return(
        <div className="projects">
            <h1>Projects</h1>
            <div className="project-cards">
                {PROJECTS.map((project) => (
                    <Project
                        key={project.id}
                        image={project.image}
                        title={project.title}
                        description={project.description}
                        gh_link={project.gh_link}
                        blogSlug={project.blogSlug}
                    />
                ))}
            </div>
        </div>
    )
}
