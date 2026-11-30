import { Github, ExternalLink } from "lucide-react"

export const ProjectCard = ({ title, description, status, technologies = [], liveUrl, githubUrl, imageUrl }) => (
  <article className="project-card">
    <div className="project-image"><img src={imageUrl} alt={`${title} preview`} loading="lazy" width="800" height="450" />{status && <span className="project-status"><span />In progress</span>}</div>
    <div className="project-body"><p className="eyebrow">{status ? "Currently building" : "Development project"}</p><h3>{title}</h3><p className="project-description">{description}</p><div className="project-tags">{technologies.map(tech => <span key={tech}>{tech}</span>)}</div><div className="project-links">{githubUrl && <a href={githubUrl} target="_blank" rel="noreferrer"><Github size={17}/> View source</a>}{liveUrl && <a href={liveUrl} target="_blank" rel="noreferrer"><ExternalLink size={17}/> Live demo</a>}{!githubUrl && !liveUrl && <span className="project-progress">Work in progress · More to come</span>}</div></div>
  </article>
)
