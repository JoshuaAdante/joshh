import React, { useState } from 'react'
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa'
import './Projects.css'

function Projects() {
  const [filter, setFilter] = useState('all')

  const projects = [
    {
      id: 1,
      title: 'E-commerce Platform',
      description: 'A full-featured e-commerce platform with product catalog, shopping cart, and payment integration.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      category: 'expertise',
      badges: ['Expertise'],
      image: '🛒',
      link: '#',
      github: '#'
    },
    {
      id: 2,
      title: 'Real-time Chat Application',
      description: 'A scalable real-time messaging platform with Socket.io for instant communication and user presence.',
      technologies: ['Socket.io', 'Express', 'React', 'MongoDB'],
      category: 'learning',
      badges: ['Learning'],
      image: '💬',
      link: '#',
      github: '#'
    },
    {
      id: 3,
      title: 'AI Content Generator',
      description: 'An intelligent content generation tool powered by OpenAI API with Next.js for optimal performance.',
      technologies: ['Next.js', 'OpenAI API', 'Tailwind CSS', 'Vercel'],
      category: 'aspiration',
      badges: ['Aspiration'],
      image: '🤖',
      link: '#',
      github: '#'
    }
  ]

  const filtered = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter)

  return (
    <section className="projects">
      <div className="projects-container">
        <div className="section-header">
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">Showcasing my expertise, learning journey, and aspirations</p>
        </div>

        <div className="filter-buttons">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Projects
          </button>
          <button 
            className={`filter-btn ${filter === 'expertise' ? 'active' : ''}`}
            onClick={() => setFilter('expertise')}
          >
            Expertise
          </button>
          <button 
            className={`filter-btn ${filter === 'learning' ? 'active' : ''}`}
            onClick={() => setFilter('learning')}
          >
            Learning
          </button>
          <button 
            className={`filter-btn ${filter === 'aspiration' ? 'active' : ''}`}
            onClick={() => setFilter('aspiration')}
          >
            Aspiration
          </button>
        </div>

        <div className="projects-grid">
          {filtered.map(project => (
            <div key={project.id} className="project-card gradient-bg">
              <div className="project-image">{project.image}</div>
              <div className="project-content">
                <div className="project-badges">
                  {project.badges.map((badge, i) => (
                    <span key={i} className={`badge badge-${project.category}`}>
                      {badge}
                    </span>
                  ))}
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.link} className="project-link">
                    <FaExternalLinkAlt /> View Project
                  </a>
                  <a href={project.github} className="project-link">
                    <FaGithub /> Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
