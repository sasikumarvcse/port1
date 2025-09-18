import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaHackerrank, FaEnvelope, FaCode } from 'react-icons/fa';
import './Home.css';

const Home = ({ isDarkMode }) => {
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  
  const titles = [
    "Software Developer",
    "Data Science"
  ];

  const socialLinks = [
    { icon: FaCode, url: 'https://leetcode.com/u/sasikumar-123/', label: 'LeetCode' },
    { icon: FaGithub, url: 'https://github.com/sasikumarvcse', label: 'GitHub' },
    { icon: FaHackerrank, url: 'https://www.hackerrank.com/profile/cse115sasikumarv', label: 'HackerRank' },
    { icon: FaLinkedin, url: 'http://www.linkedin.com/in/sasikumar-v-93bb72242', label: 'LinkedIn' },
    { icon: FaEnvelope, url: 'mailto:sasikumarvcse@gmail.com', label: 'Email' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTitleIndex((prevIndex) => (prevIndex + 1) % titles.length);
    }, 3000); // Change every 3 seconds

    return () => clearInterval(interval);
  }, [titles.length]);

  return (
    <div className="home-container">
      <div className="home-content">
        {/* Profile Section - Top */}
        <motion.div 
          className="profile-section"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="profile-content">
            {/* Left Side - Profile Photo */}
            <motion.div 
              className="profile-image-container"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="profile-image-wrapper">
                <img
                  src="/images/profile.jpg"
                  alt="Sasikumar V"
                  className="profile-image"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80';
                  }}
                />
              </div>
            </motion.div>

            {/* Right Side - Information */}
            <motion.div 
              className="profile-info"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <motion.h1 
                className="profile-name"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                I'm <span className="name-highlight">Sasikumar V</span>
              </motion.h1>
              
              <motion.p 
                className="profile-title"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                key={currentTitleIndex}
              >
                {titles[currentTitleIndex]}
              </motion.p>
              
              <motion.p 
                className="profile-location"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.0 }}
              >
                Hosur, Tamil Nadu | Mobile: +91 9342670019
              </motion.p>
              
              <motion.div 
                className="social-links"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.2 }}
              >
                {socialLinks.map((link, index) => (
                  <motion.a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                    whileHover={{ scale: 1.2, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    aria-label={link.label}
                  >
                    <link.icon />
                  </motion.a>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        {/* About Section - Bottom */}
        <motion.div 
          className="about-section"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="about-content">
            <motion.h2 
              className="about-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              About Me
            </motion.h2>
            
            <motion.div 
              className="about-text"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <p>
                I'm a passionate Computer Science Engineer with a strong foundation in 
                data science, web development, and machine learning. Currently pursuing 
                my B.E. in Computer Science and Engineering at Adhiyamaan College of Engineering, 
                Hosur, with an impressive CGPA of 8.31.
              </p>
              
              <p>
                My expertise spans across multiple domains including Python programming, 
                React development, machine learning algorithms, and data analysis. I have 
                hands-on experience with various technologies and frameworks, and I'm 
                always eager to learn and implement new solutions to real-world problems.
              </p>
              
              <p>
                I believe in continuous learning and staying updated with the latest 
                technological advancements. My goal is to contribute meaningfully to 
                the tech industry while solving complex problems through innovative solutions.
              </p>
            </motion.div>
            
            <motion.div 
              className="about-stats"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
            >
              <div className="stat-item">
                <h3>8.31</h3>
                <p>CGPA</p>
              </div>
              <div className="stat-item">
                <h3>6+</h3>
                <p>Projects</p>
              </div>
              <div className="stat-item">
                <h3>3+</h3>
                <p>Certifications</p>
              </div>
              
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
