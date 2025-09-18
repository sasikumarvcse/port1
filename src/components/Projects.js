import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaExternalLinkAlt, FaGithub, FaEye, FaCode, FaRocket } from 'react-icons/fa';
import './Projects.css';

const Projects = ({ isDarkMode }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "Built a comprehensive e-commerce platform with responsive front-end and robust backend APIs for product listing, cart management, and secure user authentication to provide a smooth shopping experience and efficient data management.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1000&h=600&fit=crop&crop=center",
      technologies: ["React", "HTML", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
      category: "web",
      period: "Jun - Sep 2025",
      features: [
        "Responsive front-end design with modern UI/UX using React and Tailwind CSS",
        "RESTful APIs for product listing, cart management, and user authentication",
        "Secure user authentication and authorization system",
        "Real-time cart updates and inventory management",
        "Payment integration and order processing system",
        "Admin dashboard for product and user management",
        "Search and filtering functionality with pagination",
        "Mobile-responsive design for optimal user experience"
      ],
      liveUrl: "#",
      githubUrl: "https://github.com/sasikumarvcse/ecommerce-platform",
      color: "#ff6b6b"
    },
    {
      id: 2,
      title: "Smart Nutrition Management System",
      description: "Developed a comprehensive Smart Nutrition Management System using Node.js for backend, Flask for ML services, and React for frontend with 95% accuracy food recognition.",
      image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1000&h=600&fit=crop&crop=center",
      technologies: ["Node.js", "React", "Flask", "TensorFlow", "OpenCV", "MongoDB"],
      category: "web",
      period: "Jan - May 2025",
      features: [
        "Accurate food recognition (95% accuracy) via image upload or live camera using R-CNN models",
        "Personalized nutrition analysis based on user profile",
        "Meal tracking with barcode scanning and portion size estimation",
        "Real-time nutrition recommendations and health insights"
      ],
      liveUrl: "http://nutri-scan-ai-psi.vercel.app",
      githubUrl: "https://github.com/sasikumarvcse/smart-nutrition-system",
      color: "#4ecdc4"
    },
    {
      id: 3,
      title: "Secure Email Processing System",
      description: "Developed an end-to-end email processing system with Python FastAPI for data masking, classification, and restoration with 95% accuracy multi-class classification.",
      image: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=1000&h=600&fit=crop&crop=center",
      technologies: ["Python", "FastAPI", "Machine Learning", "Regex", "JSON API"],
      category: "ml",
      period: "Mar - Jun 2025",
      features: [
        "Regex-based PII masking for emails without using LLMs",
        "Multi-class classification model (95% accuracy) for 15+ categories",
        "Secure JSON API following strict schema requirements",
        "Automated email processing and categorization pipeline"
      ],
      liveUrl: "https://akaike-assignment.onrender.com",
      githubUrl: "https://github.com/sasikumarvcse/email-processing-system",
      color: "#ff6b6b"
    },
    {
      id: 4,
      title: "Live News Aggregator Platform",
      description: "Developed a real-time news aggregator that fetches and displays live news from multiple API sources with user authentication and personalized feeds.",
      image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1000&h=600&fit=crop&crop=center",
      technologies: ["React", "Node.js", "MongoDB", "JWT", "News API"],
      category: "web",
      period: "Mar - Jun 2025",
      features: [
        "Real-time news fetching from multiple API sources",
        "User authentication with email verification using JWT",
        "Interactive UI with personalized news feeds and bookmarking",
        "News categorization and advanced search functionality"
      ],
      liveUrl: "https://stalwart-gecko-dbed0c.netlify.app",
      githubUrl: "https://github.com/sasikumarvcse/news-aggregator",
      color: "#45b7d1"
    },
    {
      id: 5,
      title: "District-Wise Tamil Nadu Data Analysis",
      description: "Preprocessed and analyzed Tamil Nadu district data from 2011 to 2023 using EDA and statistical analysis to identify development trends and correlations.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&h=600&fit=crop&crop=center",
      technologies: ["Python", "Pandas", "Matplotlib", "Seaborn", "Jupyter"],
      category: "data",
      period: "Dec 2024 - Jan 2025",
      features: [
        "Comprehensive data preprocessing and cleaning",
        "Exploratory Data Analysis (EDA) with statistical insights",
        "Interactive visualizations for trend analysis",
        "Correlation analysis between development indicators"
      ],
      liveUrl: "https://www.linkedin.com/posts/sasikumar-v-93bb72242_hello-connections-i-have-gathered-datasets-activity-7290985305938010112-W87w",
      githubUrl: "https://github.com/sasikumarvcse/tamilnadu-data-analysis",
      color: "#96ceb4"
    },
    {
      id: 6,
      title: "Virtual Fitness Monitoring Using ML",
      description: "Developed a system to predict vital signs (heart rate, blood pressure, respiratory rate) using facial recognition and machine learning techniques.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1000&h=600&fit=crop&crop=center",
      technologies: ["Python", "OpenCV", "Scikit-learn", "Computer Vision", "ML"],
      category: "ml",
      period: "Oct 2024 – Jan 2024",
      features: [
        "Real-time vital signs prediction using facial recognition",
        "Computer vision techniques for health monitoring",
        "Machine learning models for accurate predictions",
        "Non-invasive health monitoring solution"
      ],
      liveUrl: null,
      githubUrl: "https://github.com/sasikumarvcse/virtual-implementation-using-ML",
      color: "#feca57"
    },
    {
      id: 7,
      title: "Indian Sign Language Gesture to Speech",
      description: "Collaborated with a team to develop an ISL gesture-to-speech conversion system for improved accessibility and communication.",
      image: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=1000&h=600&fit=crop&crop=center",
      technologies: ["Python", "Computer Vision", "Machine Learning", "OpenCV"],
      category: "ml",
      period: "Oct 2024 – Nov 2024",
      features: [
        "Real-time sign language recognition",
        "Gesture-to-speech conversion system",
        "Accessibility-focused design",
        "Team collaboration and project management"
      ],
      liveUrl: null,
      githubUrl: "https://github.com/sasikumarvcse/isl-gesture-speech",
      color: "#ff9ff3"
    }
  ];

  const categories = [
    { id: 'all', name: 'All Projects', icon: FaCode },
    { id: 'web', name: 'Web Development', icon: FaRocket },
    { id: 'ml', name: 'Machine Learning', icon: FaEye },
    { id: 'data', name: 'Data Science', icon: FaCode }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <section id="projects" className="projects">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Featured Projects</h2>
          <div className="section-underline"></div>
        </motion.div>

        <div ref={ref} className="projects-content">
          {/* Filter Buttons */}
          <motion.div
            className="project-filters"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            {categories.map((category) => (
              <motion.button
                key={category.id}
                className={`filter-btn ${filter === category.id ? 'active' : ''}`}
                onClick={() => setFilter(category.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ delay: 0.3 + (categories.indexOf(category) * 0.1), duration: 0.5 }}
              >
                <category.icon className="filter-icon" />
                {category.name}
              </motion.button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <motion.div
            className="projects-grid"
            layout
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                className="project-card"
                layout
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)"
                }}
              >
                <div className="project-image-container">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="project-image"
                    loading="lazy"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x250/ff6b6b/ffffff?text=Project+Image';
                    }}
                    onLoad={(e) => {
                      e.target.style.opacity = '1';
                    }}
                    style={{ opacity: 0, transition: 'opacity 0.3s ease' }}
                  />
                  <div className="project-overlay">
                    <div className="project-links">
                      {project.liveUrl && (
                        <motion.a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link live"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <FaExternalLinkAlt />
                        </motion.a>
                      )}
                      {project.githubUrl && (
                        <motion.a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link github"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <FaGithub />
                        </motion.a>
                      )}
                    </div>
                  </div>
                  <div className="project-category" style={{ backgroundColor: project.color }}>
                    {project.category.toUpperCase()}
                  </div>
                </div>

                <div className="project-content">
                  <div className="project-header">
                    <h3 className="project-title">{project.title}</h3>
                    <span className="project-period">{project.period}</span>
                  </div>

                  <p className="project-description">{project.description}</p>

                  <div className="project-features">
                    <h4>Key Features:</h4>
                    <ul>
                      {project.features.slice(0, 3).map((feature, idx) => (
                        <li key={idx}>{feature}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="project-technologies">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="tech-tag" style={{ borderColor: project.color }}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Projects;