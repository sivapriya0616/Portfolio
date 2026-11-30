import { useState } from "react"
import { Mail, Github, Linkedin, Copy, Check, MapPin, Phone } from "lucide-react"

export const ContactSection = ({ contactInfo }) => {
  const [copyState, setCopyState] = useState('Copy email')
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(contactInfo.email); setCopyState('Copied!') }
    catch { setCopyState('Please copy the email above') }
  }
  return (
    <section id="contact" className="section contact-section">
      <p className="eyebrow">Have an idea in mind?</p><h2>Let's build<br /><span>something great.</span></h2><p className="contact-description">An interesting project, a new opportunity, or just a hello.<br />I'd love to hear from you.</p>
      <div className="email-row"><a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a><button onClick={copyEmail} aria-label={copyState} title={copyState}>{copyState === 'Copied!' ? <Check size={20}/> : <Copy size={20}/>}</button></div><span className="copy-status" role="status">{copyState !== 'Copy email' ? copyState : ''}</span>
      <div className="contact-bottom"><a className="action primary" href={`mailto:${contactInfo.email}`}><Mail size={18}/> Say hello</a><div className="contact-social"><a href={contactInfo.github} target="_blank" rel="noreferrer"><Github size={18}/> GitHub</a><a href={contactInfo.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn</a><a href={`tel:${contactInfo.phone.replace(/\s/g, '')}`}><Phone size={18}/>{contactInfo.phone}</a></div></div>
      <p className="contact-location"><MapPin size={16}/>{contactInfo.location}</p>
    </section>
  )
}
