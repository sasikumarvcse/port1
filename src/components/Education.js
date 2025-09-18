import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGraduationCap, FaAward, FaCalendarAlt } from 'react-icons/fa';
import './Education.css';

const Education = ({ isDarkMode }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const educationData = [
    {
      id: 1,
      institution: "Adhiyamaan College Of Engineering",
      degree: "BE Computer Science And Engineering",
      period: "2021-2025",
      grade: "GPA: 8.31",
      icon: FaGraduationCap,
      color: "#ff6b6b"
    },
    {
      id: 2,
      institution: "Swamy Vivekananda School",
      degree: "12th Grade",
      period: "2020-2021",
      grade: "87%",
      icon: FaAward,
      color: "#4ecdc4"
    },
    {
      id: 3,
      institution: "Swamy Vivekananda School",
      degree: "10th Grade",
      period: "2018-2019",
      grade: "84%",
      icon: FaAward,
      color: "#45b7d1"
    }
  ];

  return (
    <section id="education" className="education">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Education</h2>
          <div className="section-underline"></div>
        </motion.div>

        <div ref={ref} className="education-timeline">
          {educationData.map((item, index) => (
            <motion.div
              key={item.id}
              className="education-item"
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
            >
              <div className="timeline-marker">
                <div className="marker-icon" style={{ backgroundColor: item.color }}>
                  <item.icon />
                </div>
                <div className="timeline-line"></div>
              </div>
              
              <motion.div
                className="education-card"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)"
                }}
                transition={{ duration: 0.3 }}
              >
                <div className="card-header">
                  <h3 className="institution-name">{item.institution}</h3>
                  <div className="education-period">
                    <FaCalendarAlt className="period-icon" />
                    <span>{item.period}</span>
                  </div>
                </div>
                
                <div className="card-content">
                  <p className="degree">{item.degree}</p>
                  <div className="grade-badge" style={{ backgroundColor: item.color }}>
                    {item.grade}
                  </div>
                </div>
                
                <div className="card-footer">
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ 
                        backgroundColor: item.color,
                        width: `${parseFloat(item.grade.replace(/[^\d.]/g, '')) * 10}%`
                      }}
                    ></div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
