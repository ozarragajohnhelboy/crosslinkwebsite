import React, { useState, useEffect } from 'react'
import './Home.css'
import { FaCloud, FaShieldAlt, FaBrain, FaCode, FaLightbulb, FaRocket, FaPhone, FaEnvelope, FaMapMarkerAlt, FaArrowRight, FaCheck, FaAward, FaUsers, FaClock, FaChartLine, FaArrowUp, FaSpinner } from 'react-icons/fa'
import AnimatedBackground from '../components/AnimatedBackground'
import { sendEmail } from '../services/emailService'

function Home() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  })
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState({ type: null, message: '' })

  const services = [
    {
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and migration services to power your business growth.',
      gradient: 'linear-gradient(135deg, #5fc3d0, #4aa8b5)',
      icon: FaCloud
    },
    {
      title: 'Cybersecurity',
      description: 'Advanced security measures to protect your digital assets from evolving threats.',
      gradient: 'linear-gradient(135deg, #4aa8b5, #357a87)',
      icon: FaShieldAlt
    },
    {
      title: 'AI & Machine Learning',
      description: 'Intelligent automation and data-driven insights for smarter business decisions.',
      gradient: 'linear-gradient(135deg, #5fc3d0, #3d9ba7)',
      icon: FaBrain
    },
    {
      title: 'Custom Software',
      description: 'Tailored software solutions designed to meet your unique business requirements.',
      gradient: 'linear-gradient(135deg, #6dd5e0, #5fc3d0)',
      icon: FaCode
    },
    {
      title: 'IT Consulting',
      description: 'Strategic technology guidance to align IT with your business objectives.',
      gradient: 'linear-gradient(135deg, #4aa8b5, #5fc3d0)',
      icon: FaLightbulb
    },
    {
      title: 'Digital Transformation',
      description: 'End-to-end digital solutions to modernize your business operations.',
      gradient: 'linear-gradient(135deg, #357a87, #4aa8b5)',
      icon: FaRocket
    }
  ]

  const projects = [
    {
      title: 'Enterprise Cloud Migration',
      category: 'Cloud Infrastructure',
      description: 'Successfully migrated 50+ enterprise applications to AWS cloud infrastructure.'
    },
    {
      title: 'Banking Security System',
      category: 'Cybersecurity',
      description: 'Implemented advanced security protocols for major financial institution.'
    },
    {
      title: 'AI-Powered Analytics',
      category: 'Artificial Intelligence',
      description: 'Developed predictive analytics platform for retail chain optimization.'
    },
    {
      title: 'Healthcare Management System',
      category: 'Custom Software',
      description: 'Built comprehensive patient management system for hospital network.'
    }
  ]

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    setIsSubmitting(true)
    setSubmitStatus({ type: null, message: '' })

    const result = await sendEmail(formData)

    setIsSubmitting(false)
    setSubmitStatus({
      type: result.success ? 'success' : 'error',
      message: result.message
    })

    if (result.success) {
      setFormData({ name: '', email: '', company: '', message: '' })
      setTimeout(() => {
        setSubmitStatus({ type: null, message: '' })
      }, 5000)
    }
  }

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      })
    }, observerOptions)

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
      observer.observe(el)
    })

    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500)
      
      const heroBackground = document.querySelector('.hero-background')
      if (heroBackground) {
        const scrolled = window.scrollY
        heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`
      }
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="home">
      <button 
        className={`back-to-top ${showBackToTop ? 'show' : ''}`}
        onClick={scrollToTop}
        aria-label="Back to top"
      >
        <FaArrowUp />
      </button>
      <section id="home" className="hero">
        <div className="hero-background">
          <div className="hero-grid"></div>
          <div className="hero-glow"></div>
          <AnimatedBackground />
        </div>
        
        <div className="hero-content">
          <h1 className="hero-title fade-in">
            CROSSLINK
            <span className="hero-subtitle-line">IT Innovation Service, Inc.</span>
          </h1>
          <p className="hero-tagline fade-in delay-2">Guarding Your Digital World</p>
          <p className="hero-description fade-in delay-3">
            Empowering businesses through cutting-edge technology solutions.
            Transform your digital presence with enterprise-grade IT services.
          </p>
          <div className="hero-buttons fade-in delay-4">
            <button onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })} className="btn-primary">
              Get Started
            </button>
            <button onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })} className="btn-secondary">
              Our Services
            </button>
          </div>
        </div>

        <div className="hero-stats fade-in delay-5">
          <div className="stat-item">
            <div className="stat-number">500+</div>
            <div className="stat-label">Projects Delivered</div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <div className="stat-number">250+</div>
            <div className="stat-label">Happy Clients</div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <div className="stat-number">98%</div>
            <div className="stat-label">Success Rate</div>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Support</div>
          </div>
        </div>
      </section>

      <section id="services" className="services">
        <div className="section-container">
          <div className="section-header animate-on-scroll slide-up">
            <h2 className="section-title">Our Services</h2>
            <p className="section-description">
              Comprehensive IT solutions tailored to your business needs
            </p>
          </div>

          <div className="services-grid">
            {services.map((service, index) => {
              const IconComponent = service.icon
              return (
                <div key={index} className={`service-card animate-on-scroll slide-up delay-${index % 3 + 1}`}>
                  <div className="service-icon" style={{ background: service.gradient }}>
                    <IconComponent className="icon" />
                  </div>
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-description">{service.description}</p>
                  <div className="service-link">
                    Learn More <FaArrowRight className="arrow-icon" />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section id="about" className="about">
        <div className="section-container">
          <div className="about-content">
            <div className="about-text animate-on-scroll slide-in-left">
              <h2 className="section-title">About CrossLink</h2>
              <p className="about-paragraph">
                CrossLink IT Innovation Service, Inc. is a leading technology solutions provider 
                dedicated to transforming businesses through innovative IT services and solutions.
              </p>
              <p className="about-paragraph">
                With over a decade of experience, we've helped hundreds of organizations across 
                various industries achieve their digital transformation goals. Our team of expert 
                engineers and consultants brings world-class expertise to every project.
              </p>
              <div className="about-features">
                <div className="feature-item">
                  <FaAward className="feature-icon" />
                  <span>Industry-Leading Expertise</span>
                </div>
                <div className="feature-item">
                  <FaChartLine className="feature-icon" />
                  <span>Cutting-Edge Technology</span>
                </div>
                <div className="feature-item">
                  <FaClock className="feature-icon" />
                  <span>24/7 Customer Support</span>
                </div>
                <div className="feature-item">
                  <FaUsers className="feature-icon" />
                  <span>Proven Track Record</span>
                </div>
              </div>
            </div>

            <div className="about-image animate-on-scroll slide-in-right">
              <div className="image-placeholder">
                <div className="placeholder-grid"></div>
                <div className="placeholder-text">Innovation in Action</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="projects">
        <div className="section-container">
          <div className="section-header animate-on-scroll slide-up">
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-description">
              Discover how we've helped businesses achieve digital excellence
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <div key={index} className={`project-card animate-on-scroll scale-in delay-${index % 2 + 1}`}>
                <div className="project-image">
                  <div className="project-overlay">
                    <span className="project-category">{project.category}</span>
                  </div>
                </div>
                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <button className="project-button">View Case Study</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="section-container">
          <div className="contact-content">
            <div className="contact-info animate-on-scroll slide-in-left">
              <h2 className="section-title">Get In Touch</h2>
              <p className="contact-text">
                Ready to transform your business? Let's discuss how we can help you achieve your goals.
              </p>

              <div className="contact-details">
                <div className="contact-item">
                  <div className="contact-icon">
                    <FaPhone className="icon" />
                  </div>
                  <div>
                    <div className="contact-label">Phone</div>
                    <div className="contact-value">+123-456-7890</div>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon">
                    <FaEnvelope className="icon" />
                  </div>
                  <div>
                    <div className="contact-label">Email</div>
                    <div className="contact-value">hello@crosslink.com</div>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon">
                    <FaMapMarkerAlt className="icon" />
                  </div>
                  <div>
                    <div className="contact-label">Location</div>
                    <div className="contact-value">Manila, Philippines</div>
                  </div>
                </div>
              </div>
            </div>

            <form className="contact-form animate-on-scroll slide-in-right" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name" className="form-label">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="company" className="form-label">Company</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  className="form-textarea"
                  rows="5"
                  required
                ></textarea>
              </div>

              {submitStatus.type && (
                <div className={`form-status ${submitStatus.type}`}>
                  {submitStatus.type === 'success' && <FaCheck className="status-icon" />}
                  {submitStatus.type === 'error' && <FaEnvelope className="status-icon" />}
                  <span>{submitStatus.message}</span>
                </div>
              )}

              <button 
                type="submit" 
                className="form-submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <FaSpinner className="spinner-icon" />
                    Sending...
                  </>
                ) : (
                  'Send Message'
                )}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

