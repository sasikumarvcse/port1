import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  FaPython, FaJs, FaHtml5, FaCss3Alt, FaNodeJs, FaReact, 
  FaDatabase, FaChartLine, FaCode, FaTools, FaBrain,
  FaGitAlt, FaDocker, FaAws, FaMobile
} from 'react-icons/fa';
import { SiMongodb, SiPowerbi, SiTensorflow, SiOpencv, SiPandas, SiNumpy } from 'react-icons/si';
import './Skills.css';

const Skills = ({ isDarkMode }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const skillCategories = [
    {
      title: "Programming Languages",
      icon: FaCode,
      color: "#ff6b6b",
      skills: [
        { name: "Python", icon: FaPython, level: 90 },
        { name: "JavaScript", icon: FaJs, level: 85 },
        { name: "SQL", icon: FaDatabase, level: 80 },
        { name: "HTML5", icon: FaHtml5, level: 90 },
        { name: "CSS3", icon: FaCss3Alt, level: 85 }
      ]
    },
    {
      title: "Frameworks & Libraries",
      icon: FaTools,
      color: "#4ecdc4",
      skills: [
        { name: "Node.js", icon: FaNodeJs, level: 80 },
        { name: "React", icon: FaReact, level: 75 },
        { name: "Flask", icon: FaPython, level: 70 },
        { name: "Pandas", icon: SiPandas, level: 85 },
        { name: "NumPy", icon: SiNumpy, level: 80 },
        { name: "OpenCV", icon: SiOpencv, level: 75 }
      ]
    },
    {
      title: "Data Science & ML",
      icon: FaChartLine,
      color: "#45b7d1",
      skills: [
        { name: "Machine Learning", icon: FaBrain, level: 80 },
        { name: "TensorFlow", icon: SiTensorflow, level: 70 },
        { name: "Power BI", icon: SiPowerbi, level: 85 },
        { name: "Data Analysis", icon: FaChartLine, level: 90 },
        { name: "Data Visualization", icon: FaChartLine, level: 85 }
      ]
    },
    {
      title: "Tools & Platforms",
      icon: FaTools,
      color: "#96ceb4",
      skills: [
        { name: "Git", icon: FaGitAlt, level: 85 },
        { name: "MongoDB", icon: SiMongodb, level: 75 },
        { name: "AWS", icon: FaAws, level: 70 },
        { name: "Docker", icon: FaDocker, level: 65 },
        { name: "Mobile Dev", icon: FaMobile, level: 70 }
      ]
    }
  ];

  const softSkills = [
    "Communication", "Problem Solving", "Team Collaboration", 
    "Project Management", "Critical Thinking", "Adaptability",
    "Leadership", "Time Management", "Creativity", "Attention to Detail"
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Skills & Expertise</h2>
          <div className="section-underline"></div>
        </motion.div>

        <div ref={ref} className="skills-content">
          {/* Technical Skills */}
          <div className="technical-skills">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                className="skill-category"
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ delay: categoryIndex * 0.2, duration: 0.8 }}
              >
                <div className="category-header">
                  <div className="category-icon" style={{ backgroundColor: category.color }}>
                    <category.icon />
                  </div>
                  <h3 className="category-title">{category.title}</h3>
                </div>
                
                <div className="skills-grid">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      className="skill-item"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                      transition={{ 
                        delay: (categoryIndex * 0.2) + (skillIndex * 0.1), 
                        duration: 0.5 
                      }}
                      whileHover={{ 
                        scale: 1.05,
                        boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)"
                      }}
                    >
                      <div className="skill-icon">
                        <skill.icon />
                      </div>
                      <div className="skill-info">
                        <span className="skill-name">{skill.name}</span>
                        <div className="skill-level">
                          <div 
                            className="skill-bar"
                            style={{ 
                              width: `${skill.level}%`,
                              backgroundColor: category.color
                            }}
                          ></div>
                          <span className="skill-percentage">{skill.level}%</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Soft Skills */}
          <motion.div
            className="soft-skills"
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <h3 className="soft-skills-title">Soft Skills</h3>
            <div className="soft-skills-grid">
              {softSkills.map((skill, index) => (
                <motion.div
                  key={skill}
                  className="soft-skill-tag"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                  transition={{ 
                    delay: 1 + (index * 0.05), 
                    duration: 0.3,
                    type: "spring",
                    stiffness: 200
                  }}
                  whileHover={{ 
                    scale: 1.1,
                    backgroundColor: "#ff6b6b",
                    color: "white"
                  }}
                >
                  {skill}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
