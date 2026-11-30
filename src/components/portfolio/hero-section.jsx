import { Github, Mouse } from "lucide-react"

export const HeroSection = ({ title, contactInfo }) => {
  return (
    <section id="home" className="hero">
      <div className="hero-copy">
        <p className="eyebrow hero-intro"><span /> Hello, I'm Sivapriya</p>
        <h1>Thoughtful code.<br />Meaningful<br /><span>experiences.</span></h1>
        <p className="hero-role">{title} <span>/</span> Creative problem solver</p>
        <p className="hero-description">I turn ideas into intuitive digital products — connecting clean interfaces with the engineering that makes them work.</p>
        <div className="hero-actions"><a className="action primary" href="#projects">Explore my work</a></div>
        <div className="hero-social"><a href={contactInfo.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a><span>Based in Sri Lanka</span></div>
      </div>
      <div className="hero-art">
        <div className="art-grid" aria-hidden="true" />
        <div className="art-orbit" aria-hidden="true" />
        <div className="art-orbit orbit-two" aria-hidden="true" />
        <span className="art-label mono">Code meets creativity</span>
        <span className="code-motif" aria-hidden="true">&lt;/&gt;</span>
        <p className="art-caption">Ideas, brought to life.</p>
        <div className="floating-note"><span className="note-symbol" aria-hidden="true">&lt;/&gt;</span><div>Built with curiosity<span>Always exploring. Always building.</span></div></div>
      </div>
      <div className="hero-bottom"><a href="#projects"><Mouse size={17}/> Scroll to explore</a><span className="mono">Design minded. Engineering driven.</span></div>
    </section>
  )
}
