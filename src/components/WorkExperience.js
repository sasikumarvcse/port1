import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import './WorkExperience.css';

const WorkExperience = ({ isDarkMode }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const [expandedCards, setExpandedCards] = useState({});

  const toggleCardExpansion = (cardId) => {
    setExpandedCards(prev => ({
      ...prev,
      [cardId]: !prev[cardId]
    }));
  };

  const workData = [
    {
      id: 1,
      title: "Full Stack Developer",
      company: "GrowwPark Technologies Private Ltd",
      period: "June 2025 – Sep 2025",
      location: "Hosur,Tamil Nadu",
      type: "Full-time",
      color: "#ff6b6b",
      icon: FaBriefcase,
      responsibilities: [
        "Worked on web development projects; successfully developed an e-commerce platform using React, Tailwind CSS, Node.js, Express, and MongoDB",
        "Collaborated with a team to build billing software and implement frontend-backend integrations",
        "Developed responsive user interfaces and optimized application performance",
        "Implemented secure authentication and data management systems",
        "Participated in code reviews and maintained high code quality standards"
      ],
      technologies: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "JavaScript", "HTML", "CSS"]
    },
    {
      id: 2,
      title: "Data Science Intern",
      company: "Inspire Softech Solutions",
      period: "Dec 2023 – Jan 2024",
      location: "Remote",
      type: "Internship",
      color: "#ff6b6b",
      icon: FaBriefcase,
      responsibilities: [
        "Worked on real-time projects involving Python for Data Science",
        "Conducted data preprocessing, analysis, and dashboard creation"
      ],
      technologies: ["Python", "Data Analysis", "Dashboard Creation"]
    },
    {
      id: 3,
      title: "Flutter Developer",
      company: "Globout",
      period: "July – Sep 2024",
      location: "Remote",
      type: "Internship",
      color: "#4ecdc4",
      icon: FaBriefcase,
      responsibilities: [
        "Collaborated with a team to develop and enhance app features",
        "Improved documentation processes to streamline task tracking",
        "Utilized Git for version control and team collaboration"
      ],
      technologies: ["Flutter", "Dart", "Git", "Mobile Development"]
    },
    {
      id: 4,
      title: "Data Science Intern",
      company: "Nullclass",
      period: "Sep – Nov 2024",
      location: "Remote",
      type: "Internship",
      color: "#45b7d1",
      icon: FaBriefcase,
      responsibilities: [
        "Preprocessed raw data and created dashboards using Power BI",
        "Utilized SQL to manage and query databases efficiently"
      ],
      technologies: ["Power BI", "SQL", "Data Preprocessing", "Database Management"]
    }
  ];

  return (
    <section id="work" className="work-experience">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Work Experience</h2>
          <div className="section-underline"></div>
        </motion.div>

        <div ref={ref} className="work-grid">
          {workData.map((job, index) => (
            <motion.div
              key={job.id}
              className="work-card"
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)"
              }}
            >
              <div className="card-header">
                <div className="company-icon" style={{ backgroundColor: job.color }}>
                  <job.icon />
                </div>
                <div className="job-info">
                  <h3 className="job-title">{job.title}</h3>
                  <p className="company-name">{job.company}</p>
                  <div className="job-meta">
                    <div className="meta-item">
                      <FaCalendarAlt className="meta-icon" />
                      <span>{job.period}</span>
                    </div>
                    <div className="meta-item">
                      <FaMapMarkerAlt className="meta-icon" />
                      <span>{job.location}</span>
                    </div>
                    <div className="job-type">{job.type}</div>
                  </div>
                </div>
              </div>

              <div className="card-content">
                <h4 className="responsibilities-title">Key Responsibilities:</h4>
                <ul className={`responsibilities-list ${!expandedCards[job.id] && job.responsibilities.length > 2 ? 'collapsed' : ''}`}>
                  {job.responsibilities.map((responsibility, idx) => (
                    <motion.li
                      key={idx}
                      className="responsibility-item"
                      initial={{ opacity: 0, x: -20 }}
                      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                      transition={{ delay: (index * 0.2) + (idx * 0.1), duration: 0.5 }}
                    >
                      {responsibility}
                    </motion.li>
                  ))}
                </ul>
                {job.responsibilities.length > 2 && (
                  <motion.button
                    className="view-more-btn"
                    onClick={() => toggleCardExpansion(job.id)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{ color: job.color }}
                  >
                    {expandedCards[job.id] ? (
                      <>
                        <FaChevronUp />
                        View Less
                      </>
                    ) : (
                      <>
                        <FaChevronDown />
                        View More
                      </>
                    )}
                  </motion.button>
                )}
              </div>

              <div className="card-footer">
                <div className="technologies">
                  <h5 className="tech-title">Technologies Used:</h5>
                  <div className="tech-tags">
                    {job.technologies.map((tech, idx) => (
                      <motion.span
                        key={idx}
                        className="tech-tag"
                        style={{ borderColor: job.color }}
                        whileHover={{ 
                          scale: 1.05,
                          backgroundColor: job.color,
                          color: 'white'
                        }}
                        transition={{ duration: 0.2 }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="card-accent" style={{ backgroundColor: job.color }}></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkExperience;
