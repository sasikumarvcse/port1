import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  FaTrophy, FaCertificate, FaExternalLinkAlt, FaTimes, 
  FaChevronLeft, FaChevronRight, FaEye
} from 'react-icons/fa';
import './Certifications.css';

const Certifications = ({ isDarkMode }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const [selectedCert, setSelectedCert] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const certifications = [
    {
      id: 1,
      title: "Project Expo 2025 - First Place",
      description: "Smart Nutrition Management Using Machine Learning",
      issuer: "Adhiyamaan College of Engineering",
      date: "April 2025",
      type: "achievement",
      color: "#ff6b6b",
      icon: FaTrophy,
      images: ["/images/project_expo.jpg"],
      externalLink: null
    },
    {
      id: 2,
      title: "IJRAR Journal Publication",
      description: "Smart Nutrition Management System Research Paper",
      issuer: "International Journal of Research and Analytical Reviews",
      date: "April 2025",
      type: "publication",
      color: "#4ecdc4",
      icon: FaCertificate,
      images: ["/images/journal.jpg"],
      externalLink: "https://ijrar.org/track.php?r_id=308780"
    },
    {
      id: 3,
      title: "IJATEM Journal Publication",
      description: "Indian Sign Language Gesture to Speech Conversion",
      issuer: "International Journal of Advanced Technology and Engineering Management",
      date: "November 2024",
      type: "publication",
      color: "#45b7d1",
      icon: FaCertificate,
      images: ["/images/journal.jpg"],
      externalLink: "https://doi.org/10.59544/lnzk4758/icrcct24p70"
    },
    {
      id: 4,
      title: "TCS Digital Software Engineering",
      description: "Digital Software Engineering and DevOps Certification",
      issuer: "Tata Consultancy Services",
      date: "February 2024",
      type: "certification",
      color: "#96ceb4",
      icon: FaCertificate,
      images: ["/images/tcs_1.jpg"],
      externalLink: null
    },
    {
      id: 5,
      title: "NPTEL Industrial 4.0",
      description: "Introduction to Industrial 4.0 Certification",
      issuer: "National Programme on Technology Enhanced Learning",
      date: "January - April 2024",
      type: "certification",
      color: "#feca57",
      icon: FaCertificate,
      images: ["/images/Screenshot 2025-04-26 085106.png"],
      externalLink: null
    },
    {
      id: 6,
      title: "TCS ESG Virtual Experience",
      description: "Environmental, Social, and Governance Program",
      issuer: "Tata Consultancy Services",
      date: "June 2023",
      type: "certification",
      color: "#ff9ff3",
      icon: FaCertificate,
      images: ["/images/esg.jpg"],
      externalLink: null
    },
    {
      id: 7,
      title: "Workshops & Training",
      description: "AWS, Machine Learning, and Deep Learning Workshops",
      issuer: "Various Organizations",
      date: "2023 - 2024",
      type: "workshop",
      color: "#a55eea",
      icon: FaCertificate,
      images: ["/images/aws.jpg", "/images/AI.jpg", "/images/datasciencecourse.jpg"],
      externalLink: null
    },
    {
      id: 8,
      title: "Hackathon Participation",
      description: "Smart India Hackathon 2023 & 2024",
      issuer: "Government of India",
      date: "2023 & 2024",
      type: "hackathon",
      color: "#26de81",
      icon: FaTrophy,
      images: ["/images/hack1.jpg", "/images/hack2.jpg"],
      externalLink: null
    }
  ];

  const openModal = (cert) => {
    setSelectedCert(cert);
    setCurrentImageIndex(0);
  };

  const closeModal = () => {
    setSelectedCert(null);
    setCurrentImageIndex(0);
  };

  const nextImage = () => {
    if (selectedCert && selectedCert.images.length > 0) {
      setCurrentImageIndex((prev) => 
        prev === selectedCert.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (selectedCert && selectedCert.images.length > 0) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? selectedCert.images.length - 1 : prev - 1
      );
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'achievement': return FaTrophy;
      case 'publication': return FaCertificate;
      case 'certification': return FaCertificate;
      case 'workshop': return FaCertificate;
      case 'hackathon': return FaTrophy;
      default: return FaCertificate;
    }
  };

  return (
    <section id="certifications" className="certifications">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Achievements & Certifications</h2>
          <div className="section-underline"></div>
        </motion.div>

        <div ref={ref} className="certifications-grid">
          {certifications.map((cert, index) => {
            const TypeIcon = getTypeIcon(cert.type);
            return (
              <motion.div
                key={cert.id}
                className="certification-card"
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)"
                }}
                onClick={() => openModal(cert)}
              >
                <div className="card-header">
                  <div className="cert-icon" style={{ backgroundColor: cert.color }}>
                    <TypeIcon />
                  </div>
                  <div className="cert-type">{cert.type.toUpperCase()}</div>
                </div>

                <div className="card-content">
                  <h3 className="cert-title">{cert.title}</h3>
                  <p className="cert-description">{cert.description}</p>
                  <p className="cert-issuer">{cert.issuer}</p>
                  <p className="cert-date">{cert.date}</p>
                </div>

                <div className="card-footer">
                  <div className="cert-actions">
                    {cert.images.length > 0 && (
                      <button className="action-btn view">
                        <FaEye />
                        View
                      </button>
                    )}
                    {cert.externalLink && (
                      <a 
                        href={cert.externalLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="action-btn external"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <FaExternalLinkAlt />
                        Link
                      </a>
                    )}
                  </div>
                </div>

                <div className="card-accent" style={{ backgroundColor: cert.color }}></div>
              </motion.div>
            );
          })}
        </div>

        {/* Modal */}
        <AnimatePresence>
          {selectedCert && (
            <motion.div
              className="modal-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
            >
              <motion.div
                className="modal-content"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              >
                <button className="modal-close" onClick={closeModal}>
                  <FaTimes />
                </button>

                <div className="modal-header">
                  <div className="modal-icon" style={{ backgroundColor: selectedCert.color }}>
                    {React.createElement(getTypeIcon(selectedCert.type))}
                  </div>
                  <div>
                    <h3 className="modal-title">{selectedCert.title}</h3>
                    <p className="modal-issuer">{selectedCert.issuer}</p>
                    <p className="modal-date">{selectedCert.date}</p>
                  </div>
                </div>

                <div className="modal-body">
                  <p className="modal-description">{selectedCert.description}</p>
                  
                  {selectedCert.images.length > 0 && (
                    <div className="image-gallery">
                      <div className="image-container">
                        <img 
                          src={selectedCert.images[currentImageIndex]} 
                          alt={`${selectedCert.title} certificate`}
                          className="gallery-image"
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/400x300/ff6b6b/ffffff?text=Certificate';
                          }}
                        />
                        {selectedCert.images.length > 1 && (
                          <>
                            <button className="gallery-nav prev" onClick={prevImage}>
                              <FaChevronLeft />
                            </button>
                            <button className="gallery-nav next" onClick={nextImage}>
                              <FaChevronRight />
                            </button>
                            <div className="image-counter">
                              {currentImageIndex + 1} / {selectedCert.images.length}
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  )}

                  {selectedCert.externalLink && (
                    <div className="modal-actions">
                      <a 
                        href={selectedCert.externalLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="modal-link-btn"
                      >
                        <FaExternalLinkAlt />
                        View Publication
                      </a>
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Certifications;
