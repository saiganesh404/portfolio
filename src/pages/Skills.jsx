import { useState } from "react"
import "./skills.css"

const SKILL_GROUPS = [
    {
        category: "AI & Robotics",
        items: ["ROS 2", "Computer Vision", "Machine Learning", "Embedded Systems", "Autonomous Navigation"],
    },
    {
        category: "Languages",
        items: ["Python", "C / C++", "JavaScript", "HTML / CSS"],
    },
    {
        category: "Web & Tools",
        items: ["React", "Node.js", "Git & GitHub", "Linux", "Vite"],
    },
]

export default function Skills(){
    const [selected, setSelected] = useState("All")
    const categories = ["All", ...SKILL_GROUPS.map((g) => g.category)]

    const visibleGroups = selected === "All"
        ? SKILL_GROUPS
        : SKILL_GROUPS.filter((g) => g.category === selected)

    return(
        <div className="skills">
            <div className="skills-header">
                <h1>Skills</h1>
                <div className="skills-filters" role="group" aria-label="Filter skills by category">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            type="button"
                            className={`skills-filter-btn${selected === cat ? " active" : ""}`}
                            onClick={() => setSelected(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <div className="skills-groups">
                {visibleGroups.map((group) => (
                    <section key={group.category} className="skills-group">
                        <h2>{group.category}</h2>
                        <ul className="skills-list">
                            {group.items.map((item) => (
                                <li key={item} className="skill-tag">
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
            </div>
        </div>
    )
}
