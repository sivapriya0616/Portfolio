import { useEffect, useState } from "react"
import { Menu, X, Code2, Database, Terminal, Github, Sun, Moon } from "lucide-react"
import { HeroSection } from "@/components/portfolio/hero-section"
import { ProjectsSection } from "@/components/portfolio/projects-section"
import { ContactSection } from "@/components/portfolio/contact-section"
import project1Image from "../assets/e-commerce.png";
import project2Image from "../assets/invoice-Generator.png";
import project3Image from "../assets/LMS.png";
import project4Image from "../assets/Authentication-Page.png";
import project5Image from "../assets/QR-Generator.png";
import translationProjectImage from "../assets/sinhala-tamil-document-translation.jpg"
import hospitalProjectImage from "../assets/hospital-management-system.jpg"
import yaalaLabsLogo from "../assets/yaala-labs-logo.png"
import universityLogo from "../assets/university-of-moratuwa-logo.png"



const Index = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0b0e11' : '#ffffff')
    try { localStorage.setItem('portfolio-theme', theme) } catch { /* Theme still works when storage is unavailable. */ }
  }, [theme])
  const portfolioData = {
    name: "Sivapriya.S",
    title: "Software Engineer",
    description: "I'm a passionate developer who loves creating beautiful, functional, and user-centered digital experiences. With expertise in modern web technologies, I bring ideas to life through clean code and thoughtful design.",
    skills: ["Java", "C++", "Python", "MySQL", "React", "JavaScript", "Node.js", "MongoDB", "Git", "Kubernetes", "Docker", "AWS"],
    resumeUrl: "/Sivapriya_S_Resume.pdf", // Place your resume file at public/resume.pdf

    projects: [
      {
        id: "6",
        title: "Sinhala–Tamil Machine Document Translation",
        githubUrl: "https://github.com/aaivu/MATS-STOD",
        description: "Our final-year team project focuses on automatically translating documents between Sinhala and Tamil.",
        status: "Ongoing",
        imageUrl: translationProjectImage,
        featured: true
      },
      {
        id: "7",
        title: "Hospital Management System",
        githubUrl: "https://github.com/thusykanna/HospitalManagementSystem",
        description: "A system designed to help hospital staff manage day-to-day operations.",
        status: "Ongoing",
        imageUrl: hospitalProjectImage,
        featured: true
      },
      {
        id: "1",
        title: "E-Commerce Platform",
        description: "Built end-to-end e-commerce features including product browsing, cart management, and checkout with secure Passport.js/JWT authentication.",
        technologies: ["React", "JavaScript", "Node.js", "MongoDB","Express"],
        // liveUrl: "#",
        githubUrl: "https://github.com/sivapriya0616/E-Commerce.git",
        imageUrl: project1Image,
        featured: true
      },
      {
        id: "2",
        title: "Invoice-Generator",
        description: "Created an invoice creation tool with secure login, live preview, PDF export (jsPDF/html2canvas), and email integration.",
        technologies: ["React", "JavaScript", "Spring Boot", "MongoDB","Cloudinary"],
        // liveUrl: "#",
        githubUrl: "https://github.com/sivapriya0616/InvoiceGenerator.git",
        imageUrl: project2Image,
        featured: true
      },
      {
        id: "3",
        title: "Subscription-Based Learning Platform",
        description: "Built a subscription-based e-learning platform with secure login, payments, and cloud storage. Students can access courses, track progress, and receive automated certificates. Instructors manage content, quizzes, and monitor student performance via dashboards.",
        technologies: ["React", "JavaScript", "Node.js", "Supabase","Express","DigitalOcean"],
        // liveUrl: "#",
        githubUrl: "https://github.com/SubscriptionBasedOnlineLearningPlatfrom/Online-Course-Platform.git",
        imageUrl:project3Image,
        featured: true

      },
      {
        id: "4",
        title: "Authentication Page",
        description: "Developed a full-stack authentication app with React, Node/Express, and MySQL, featuring secure registration/login with bcrypt and session management. Implemented protected routes, error handling, and logout with CORS configured for smooth local development.",
        technologies: ["React", "JavaScript", "CSS", "MySQL","Express","Node.js"],
        // liveUrl: "#",
        githubUrl: "https://github.com/sivapriya0616/Full-Stack.git",
        imageUrl: project4Image,
        featured: true

      },
      {
        id: "5",
        title: "QR-Generator",
        description: "Built a lightweight React app that generates QR codes instantly from text or URLs with a clean, responsive UI. Features real-time QR previews, client-side rendering, and accessible design for smooth use on desktop.",
        technologies: ["React", "JavaScript", "CSS"],
        // liveUrl: "#",
        githubUrl: "https://github.com/sivapriya0616/Qrcode-generator.git",
        imageUrl: project5Image,
        featured: true

      }
    ],

    contactInfo: {
      email: "sivapriya.22@cse.mrt.ac.lk",
      phone: "+94 743148389",
      location: "Neervely North Neervely,Jaffna,Sri Lanka.",
      linkedin: "https://www.linkedin.com/in/sivapriya-sivapragasam-6319192b0/",
      github: "https://github.com/sivapriya0616",

    }
  }

  return (
    <div className="portfolio">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Sivapriya home">siva<span>priya.</span><span className="brand-slash"> /</span></a>
        <button className="theme-toggle" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'} title={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}>{theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}<span>{theme === 'light' ? 'Dark' : 'Light'}</span></button>
        <button className="menu-toggle" aria-expanded={menuOpen} aria-controls="navigation" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav id="navigation" className={menuOpen ? "navigation is-open" : "navigation"} aria-label="Main navigation" onClick={() => setMenuOpen(false)}>
          <a href="#projects">Work</a><a href="#about">About</a><a href="#experience">Experience</a><a className="nav-contact" href="#contact">Let's talk</a>
        </nav>
      </header>
      <main id="main">
        <HeroSection {...portfolioData} />
        <div className="stack-strip"><span className="eyebrow">My everyday toolkit</span><div>{portfolioData.skills.map(skill => <span key={skill}>{skill}</span>)}</div></div>
        <ProjectsSection projects={portfolioData.projects} />
        <section id="about" className="section about-section">
          <div><p className="eyebrow">The person behind the code</p><h2>Curious by nature.<br /><span>Engineer by craft.</span></h2></div>
          <div className="about-copy"><p>Final-year Computer Science and Engineering undergraduate with industry experience at Yaala Labs. I enjoy building frontend and backend applications, solving technical problems, and collaborating with teams. I am eager to grow as a software engineer.</p><a className="text-link" href={portfolioData.contactInfo.github} target="_blank" rel="noreferrer"><Github size={18} /> Explore my GitHub</a></div>
          <div className="expertise-grid">
            {[{icon: Code2, title: "Frontend development", text: "Responsive interfaces built around real people.", skills: "React · JavaScript · CSS"}, {icon: Database, title: "Backend & data", text: "The logic, APIs, and data behind the experience.", skills: "Node.js · Spring Boot · MySQL · MongoDB"}, {icon: Terminal, title: "Engineering foundations", text: "Problem solving with a strong technical foundation.", skills: "Java · C++ · Python · Git"}].map(({icon: Icon, title, text, skills}) => <article className="expertise" key={title}><Icon size={24}/><h3>{title}</h3><p>{text}</p><span className="mono">{skills}</span></article>)}
          </div>
        </section>
        <section id="experience" className="section journey-section">
          <div className="section-heading"><div><p className="eyebrow">Learning. Building. Growing.</p><h2>My journey<span>.</span></h2></div><p>A foundation in engineering.<br />A mindset of continuous learning.</p></div>
          <div className="journey-row"><div className="journey-type">Experience</div><div className="organization-logo"><img src={yaalaLabsLogo} alt="Yaala Labs" /></div><div><span className="eyebrow">Yaala Labs</span><h3>Software Engineer Intern</h3><p>Working with a team building cloud-based technology for asset marketplaces and trading venues.</p><a className="text-link" href="https://www.yaalalabs.com/" target="_blank" rel="noreferrer">Visit Yaala Labs</a></div></div>
          <div className="journey-row" id="education"><div className="journey-type">Education<br /><span>2023 — Present</span></div><div className="organization-logo university"><img src={universityLogo} alt="University of Moratuwa" /></div><div><span className="eyebrow">University of Moratuwa</span><h3>Computer Science & Engineering</h3><p>Expected completion at the end of 2027.</p></div></div>
        </section>
        <ContactSection contactInfo={portfolioData.contactInfo} />
      </main>
      <footer className="site-footer"><a className="wordmark" href="#home">siva<span>priya.</span></a><p>Thoughtfully designed. Carefully built.</p><span>© {new Date().getFullYear()} Sivapriya S.</span></footer>
    </div>
  )
}
export default Index
