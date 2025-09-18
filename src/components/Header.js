import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaHackerrank, FaEnvelope, FaCode } from 'react-icons/fa';
import './Header.css';

const Header = ({ isDarkMode }) => {
  const [typedText, setTypedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const fullText = "I'm Sasikumar V";
  const roles = [
    "Computer Science Engineer",
    "Data Science Enthusiast", 
    "Web Developer",
    "Machine Learning Practitioner"
  ];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

  useEffect(() => {
    const typeInterval = setInterval(() => {
      if (currentIndex < fullText.length) {
        setTypedText(fullText.slice(0, currentIndex + 1));
        setCurrentIndex(currentIndex + 1);
      } else {
        clearInterval(typeInterval);
      }
    }, 100);

    return () => clearInterval(typeInterval);
  }, [currentIndex, fullText]);

  useEffect(() => {
    const roleInterval = setInterval(() => {
      setCurrentRoleIndex((prevIndex) => (prevIndex + 1) % roles.length);
    }, 3000);

    return () => clearInterval(roleInterval);
  }, [roles.length]);

  const socialLinks = [
    { icon: FaCode, url: 'https://leetcode.com/u/sasikumar-123/', label: 'LeetCode' },
    { icon: FaGithub, url: 'https://github.com/sasikumarvcse', label: 'GitHub' },
    { icon: FaHackerrank, url: 'https://www.hackerrank.com/profile/cse115sasikumarv', label: 'HackerRank' },
    { icon: FaLinkedin, url: 'http://www.linkedin.com/in/sasikumar-v-93bb72242', label: 'LinkedIn' },
    { icon: FaEnvelope, url: 'mailto:sasikumarvcse@gmail.com', label: 'Email' }
  ];

  return (
    <section id="home" className="header">
      <div className="container">
        <motion.div
          className="header-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="profile-image-container"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <div className="profile-image-wrapper">
              <img
                src="/images/profile.jpg"
                alt="Sasikumar V"
                className="profile-image"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/200x200/ff6b6b/ffffff?text=SV';
                }}
              />
              <div className="profile-image-overlay">
                <div className="pulse-ring"></div>
                <div className="pulse-ring delay-1"></div>
                <div className="pulse-ring delay-2"></div>
              </div>
            </div>
          </motion.div>

          <motion.h1
            className="header-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <span className="typed-text">{typedText}</span>
            <span className="cursor">|</span>
          </motion.h1>

          <motion.div
            className="role-container"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <motion.span
              key={currentRoleIndex}
              className="role-text"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              {roles[currentRoleIndex]}
            </motion.span>
          </motion.div>

          <motion.p
            className="header-location"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
          >
            Hosur, Tamil Nadu | Mobile: +91 9342670019
          </motion.p>

          <motion.div
            className="social-links"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            {socialLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                whileHover={{ 
                  scale: 1.2, 
                  rotate: 360,
                  boxShadow: "0 8px 25px rgba(255, 107, 107, 0.3)"
                }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.5 + index * 0.1, duration: 0.3 }}
                aria-label={link.label}
              >
                <link.icon className="social-icon" />
              </motion.a>
            ))}
          </motion.div>

          <motion.div
            className="scroll-indicator"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 0.8 }}
          >
            <motion.div
              className="scroll-arrow"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span>↓</span>
            </motion.div>
            <span className="scroll-text">Scroll to explore</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Header;
