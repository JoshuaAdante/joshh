import React, { useState } from 'react'
import { FaEnvelope, FaPhone, FaLinkedin, FaGithub, FaTwitter } from 'react-icons/fa'
import './Contact.css'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const validateForm = () => {
    if (!formData.name.trim()) {
      setError('Please enter your name')
      return false
    }
    if (!formData.email.trim()) {
      setError('Please enter your email')
      return false
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address')
      return false
    }
    if (!formData.message.trim()) {
      setError('Please enter a message')
      return false
    }
    if (formData.message.trim().length < 10) {
      setError('Message must be at least 10 characters long')
      return false
    }
    setError('')
    return true
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    try {
      // For now, we'll just simulate a submission
      // In production, this would send to a backend service or email service
      console.log('Form submitted:', formData)
      setSubmitted(true)
      setFormData({ name: '', email: '', message: '' })
      
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitted(false), 5000)
    } catch (err) {
      setError('Failed to send message. Please try again.')
    }
  }

  return (
    <section className="contact">
      <div className="contact-container">
        <div className="section-header">
          <h2 className="section-title">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="section-subtitle">Have a project in mind? Let's connect and build something amazing</p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <div className="info-group">
              <h3 className="info-title">Contact Information</h3>
              
              <div className="info-item">
                <FaEnvelope className="info-icon" />
                <div>
                  <p className="info-label">Email</p>
                  <a href="mailto:joshua@example.com">joshua@example.com</a>
                </div>
              </div>

              <div className="info-item">
                <FaPhone className="info-icon" />
                <div>
                  <p className="info-label">Phone</p>
                  <a href="tel:+1234567890">+1 (234) 567-890</a>
                </div>
              </div>
            </div>

            <div className="info-group">
              <h3 className="info-title">Follow Me</h3>
              <div className="social-links">
                <a href="#" className="social-link" title="LinkedIn">
                  <FaLinkedin />
                </a>
                <a href="#" className="social-link" title="GitHub">
                  <FaGithub />
                </a>
                <a href="#" className="social-link" title="Twitter">
                  <FaTwitter />
                </a>
              </div>
            </div>
          </div>

          <form className="contact-form gradient-bg" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                rows="6"
                className="form-input form-textarea"
              ></textarea>
            </div>

            {error && <div className="form-error">{error}</div>}
            {submitted && <div className="form-success">Message sent successfully! I'll get back to you soon.</div>}

            <button type="submit" className="btn btn-primary form-submit">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
