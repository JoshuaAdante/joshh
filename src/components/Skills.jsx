import React from 'react'
import { FaReact, FaNode, FaDatabase, FaGitAlt, FaDocker } from 'react-icons/fa'
import { SiTypescript, SiGraphql, SiAmazonaws, SiNextdotjs } from 'react-icons/si'
import './Skills.css'

function Skills() {
  const skills = [
    {
      category: 'Expertise',
      level: 'expertise',
      description: 'Strong proficiency - Production ready',
      items: [
        { name: 'React.js', icon: FaReact, color: '#61dafb' },
        { name: 'Node.js', icon: FaNode, color: '#68a063' },
        { name: 'MongoDB', icon: FaDatabase, color: '#13aa52' },
        { name: 'Git & GitHub', icon: FaGitAlt, color: '#f1502f' }
      ]
    },
    {
      category: 'Currently Learning',
      level: 'learning',
      description: 'Active development and skill building',
      items: [
        { name: 'TypeScript', icon: SiTypescript, color: '#3178c6' },
        { name: 'AWS', icon: SiAmazonaws, color: '#ff9900' },
        { name: 'GraphQL', icon: SiGraphql, color: '#e10098' },
        { name: 'Docker', icon: FaDocker, color: '#2496ed' }
      ]
    },
    {
      category: 'Aspiration',
      level: 'aspiration',
      description: 'Future focus areas and goals',
      items: [
        { name: 'Next.js', icon: SiNextdotjs, color: '#ffffff' },
        { name: 'Advanced AWS', icon: SiAmazonaws, color: '#ff9900' },
        { name: 'Machine Learning', icon: null, color: '#4285f4', text: 'ML' },
        { name: 'Microservices', icon: FaDocker, color: '#2496ed' }
      ]
    }
  ]

  return (
    <section className="skills">
      <div className="skills-container">
        <div className="section-header">
          <h2 className="section-title">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="section-subtitle">Technologies and tools I work with</p>
        </div>

        <div className="skills-grid">
          {skills.map((skillGroup, idx) => (
            <div key={idx} className="skill-category gradient-bg">
              <div className="category-header">
                <h3 className="category-title">{skillGroup.category}</h3>
                <p className="category-level">{skillGroup.level}</p>
              </div>
              <p className="category-description">{skillGroup.description}</p>
              
              <div className="skills-list">
                {skillGroup.items.map((skill, i) => {
                  const IconComponent = skill.icon
                  return (
                    <div key={i} className={`skill-item skill-${skillGroup.level}`}>
                      {IconComponent ? (
                        <IconComponent 
                          size={40} 
                          style={{ color: skill.color }}
                        />
                      ) : (
                        <div className="skill-text-icon">{skill.text}</div>
                      )}
                      <span>{skill.name}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
