import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './Summary.css';

const Summary = ({ isDarkMode }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <section id="summary" className="summary">
      <div className="container">
        <motion.div
          ref={ref}
          className="summary-card"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="summary-header"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h2 className="summary-title">About Me</h2>
            <div className="title-underline"></div>
          </motion.div>
          
          <motion.div
            className="summary-content"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <p className="summary-text">
              I'm <strong>Sasikumar</strong>, pursuing B.E. in Computer Science and Engineering, 
              skilled in Python, SQL, Power BI, and familiar with data science and web development 
              (Node.js, HTML, CSS, Flask). Experienced in EDA, ML, and building projects like 
              virtual fitness monitoring and ISL gesture-to-speech conversion. Seeking opportunities 
              to apply my technical skills to solve real-world problems and deliver impactful solutions.
            </p>
          </motion.div>

          <motion.div
            className="summary-highlights"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <div className="highlight-item">
              <div className="highlight-icon">🎓</div>
              <span>Computer Science Engineering</span>
            </div>
            <div className="highlight-item">
              <div className="highlight-icon">💻</div>
              <span>Full-Stack Development</span>
            </div>
            <div className="highlight-item">
              <div className="highlight-icon">🤖</div>
              <span>Machine Learning & AI</span>
            </div>
            <div className="highlight-item">
              <div className="highlight-icon">📊</div>
              <span>Data Science & Analytics</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Summary;
