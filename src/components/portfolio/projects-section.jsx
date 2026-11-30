import { useState } from "react"
import { ProjectCard } from "@/components/ui/project-card"

export const ProjectsSection = ({ projects }) => {
  const [filter, setFilter] = useState("All projects")
  const visible = projects.filter(project => filter === "All projects" || (filter === "In progress" ? project.status === "Ongoing" : project.status !== "Ongoing"))
  return (
    <section id="projects" className="section projects-section">
      <div className="section-heading"><div><p className="eyebrow">A selection of things I've built</p><h2>Ideas into <span>reality.</span></h2></div><p>Real problems, thoughtful solutions.<br />A look inside my development work.</p></div>
      <div className="project-toolbar"><div className="filters" aria-label="Filter projects">{["All projects", "Completed", "In progress"].map(label => <button key={label} onClick={() => setFilter(label)} aria-pressed={filter === label} className={filter === label ? "selected" : ""}>{label}</button>)}</div><span className="mono" aria-live="polite">{visible.length} projects</span></div>
      <div className="project-grid">{visible.map(project => <ProjectCard key={project.id} {...project} />)}</div>
    </section>
  )
}
