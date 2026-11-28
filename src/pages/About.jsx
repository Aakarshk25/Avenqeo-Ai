import React from 'react'
import { Link } from 'react-router-dom'

const solutions = [
  ['01', 'Customer Support AI', 'Intelligent customer interactions, enquiry management and support workflows designed to improve customer experiences.'],
  ['02', 'Marketing AI', 'Campaign assistance, content creation, brand development and marketing workflows designed to help businesses grow their presence.'],
  ['03', 'Operations AI', 'Intelligent workflow coordination, process optimisation and repetitive task automation to make business operations more efficient.'],
  ['04', 'Community AI', 'Intelligent community engagement, audience interactions and relationship management designed to help businesses build and nurture stronger communities.'],
]

const principles = [
  ['01', 'Innovation with purpose', 'We build technology to solve meaningful problems.'],
  ['02', 'Intelligence with responsibility', 'We believe powerful technology must be developed and used thoughtfully.'],
  ['03', 'Adaptability', 'We design for a business world that never stops evolving.'],
  ['04', 'Simplicity', 'Advanced technology should make work easier, not more complicated.'],
  ['05', 'Built for the future', 'We continuously look beyond today\u2019s limitations.'],
]

export default function About() {
  return (
    <div className="about-page">
      <section className="about-hero" aria-labelledby="about-title">
        <div className="container about-hero-grid">
          <div className="about-hero-heading">
            <span className="about-kicker">ABOUT US</span>
            <h1 id="about-title">We Build<br />Technology With<br />Purpose</h1>
            <p>Enterprise Platforms, Scalable Systems, and Digital Experiences<br />Built for Long-Term Growth</p>
          </div>
          <div className="about-hero-copy">
            <p className="about-lead">
              We believe the future of business will not be defined by how much work people can do, but by how intelligently that work can be accomplished.
            </p>
            <p>Avenqeo AI is building intelligent AI-powered solutions designed to help businesses simplify operations, improve productivity and unlock new opportunities for growth.</p>
            <p>Our vision is to make advanced artificial intelligence practical, accessible and valuable for businesses of every size.</p>
            <p>We are working towards a future where businesses can move beyond repetitive manual processes and work alongside intelligent digital systems that understand tasks, coordinate workflows and help achieve meaningful outcomes.</p>
          </div>
        </div>
        <div className="about-orbit" aria-hidden="true"><span /><span /><span /></div>
      </section>

      <section className="about-story" aria-labelledby="story-title">
        <div className="container about-story-grid">
          <div>
            <span className="about-kicker">OUR STORY</span>
            <h2 id="story-title">A Journey Built</h2>
          </div>
          <div className="about-story-copy">
            <p>The name Avenqeo represents our forward-looking approach to technology, innovation and continuous evolution.</p>
            <p>We don&apos;t see AI as simply another software feature. We see it as an opportunity to rethink how businesses operate, make decisions and grow.</p>
          </div>
        </div>
      </section>

      <section className="about-philosophy">
        <div className="container about-philosophy-grid">
          <div className="about-section-heading">
            <span className="about-kicker">WHY AVENQEO</span>
            <h2>One intelligent foundation.<br />Multiple possibilities.</h2>
          </div>
          <div className="about-philosophy-copy">
            <p>Our philosophy is simple:</p>
            <p className="about-highlight">A future without conventional limits.</p>
          </div>
        </div>
      </section>

      <section className="about-solutions" id="what-we-build">
        <div className="container">
          <div className="about-section-heading">
            <span className="about-kicker">WHAT WE ARE BUILDING</span>
            <h2>A digital workforce for<br />essential business functions.</h2>
          </div>
          <div className="about-solution-grid">
            {solutions.map(([number, title, text]) => (
              <article className="about-solution-card" key={title}>
                <span className="about-solution-number">{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <p className="about-solutions-note">
            Our goal is to bring these capabilities together through connected, adaptable AI-powered products that work alongside businesses and evolve with their needs.
          </p>
        </div>
      </section>

      <section className="about-direction">
        <div className="container about-direction-grid">
          <article>
            <span className="about-kicker">OUR VISION</span>
            <h2>Globally recognised AI technology, built for what comes next.</h2>
            <p>To become a globally recognised AI technology company, creating intelligent products that help businesses operate more efficiently and prepare for what comes next.</p>
          </article>
          <article>
            <span className="about-kicker">OUR MISSION</span>
            <h2>Transform complexity into intelligent, accessible scale.</h2>
            <p>To transform complex business processes into intelligent, accessible and scalable solutions through responsible innovation.</p>
          </article>
        </div>
      </section>

      <section className="about-principles">
        <div className="container">
          <div className="about-section-heading">
            <span className="about-kicker">OUR PRINCIPLES</span>
            <h2>The standards behind<br />everything we build.</h2>
          </div>
          <div className="about-principle-list">
            {principles.map(([number, title, text]) => (
              <article className="about-principle-row" key={title}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="about-closing">
            <p>Avenqeo AI</p>
            <h2>Built for what comes after next.</h2>
            <Link className="button button-primary" to="/book-a-demo">Build With Us</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
