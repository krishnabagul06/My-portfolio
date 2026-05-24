import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { FaGithub as Github } from 'react-icons/fa';
import bloodbridgeImg from '../assets/bloodbridge.png';
import vegetablecartImg from '../assets/vegetablecart.png';
import facephotoImg from '../assets/facephoto.png';

const Projects = () => {
  const projects = [
    {
      title: 'BloodBridge',
      description: 'A comprehensive blood donor platform connecting donors with patients in need. Features real-time tracking, notifications, and an intuitive dashboard.',
      tech: ['React', 'Node.js', 'MongoDB', 'Express'],
      github: '#',
      live: '#',
      image: bloodbridgeImg
    },
    {
      title: 'Vegetable Cart Tracking App',
      description: 'A mobile application to track local vegetable carts in real-time, helping users find fresh produce and vendors to expand their reach.',
      tech: ['React Native', 'Firebase', 'Google Maps API'],
      github: '#',
      live: '#',
      image: vegetablecartImg
    },
    {
      title: 'Face Photo Finder System',
      description: 'An AI-powered system that uses facial recognition to find and group photos of specific individuals from large datasets.',
      tech: ['Python', 'OpenCV', 'TensorFlow', 'Flask'],
      github: '#',
      live: '#',
      image: facephotoImg
    }
  ];

  return (
    <section id="projects" className="section" style={{ background: 'var(--bg-color)' }}>
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Featured <span className="text-gradient">Projects</span>
        </motion.h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem', marginTop: '3rem' }}>
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="glass-card"
              style={{ overflow: 'hidden', padding: 0, display: 'flex', flexDirection: 'column' }}
            >
              <div style={{ height: '200px', overflow: 'hidden', position: 'relative' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.5))', zIndex: 1 }}></div>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} 
                  onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
                  onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                />
              </div>
              <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{project.title}</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: 1.6, flex: 1 }}>
                  {project.description}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
                  {project.tech.map((tag, i) => (
                    <span key={i} style={{ padding: '0.25rem 0.75rem', background: 'rgba(59, 130, 246, 0.1)', color: 'var(--accent-blue)', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '500' }}>
                      {tag}
                    </span>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <a href={project.github} className="btn btn-outline" style={{ flex: 1, padding: '0.5rem' }}>
                    <Github size={18} /> Code
                  </a>
                  <a href={project.live} className="btn btn-primary" style={{ flex: 1, padding: '0.5rem' }}>
                    <ExternalLink size={18} /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
