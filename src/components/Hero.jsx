import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Download, FolderGit2, Mail } from 'lucide-react';
import { SiLeetcode, SiGithub, SiInstagram } from 'react-icons/si';
import { FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import sittingPhoto from '../assets/sitting.png';

const Hero = () => {
  return (
    <section id="home" className="section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', paddingTop: '100px' }}>
      {/* Background elements */}
      <div style={{ position: 'absolute', top: '20%', left: '10%', width: '300px', height: '300px', background: 'var(--accent-purple)', borderRadius: '50%', filter: 'blur(150px)', opacity: 0.3, zIndex: -1 }} className="animate-float"></div>
      <div style={{ position: 'absolute', bottom: '10%', right: '10%', width: '400px', height: '400px', background: 'var(--accent-blue)', borderRadius: '50%', filter: 'blur(150px)', opacity: 0.2, zIndex: -1 }} className="animate-float" style={{ animationDelay: '2s' }}></div>

      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '4rem', alignItems: 'center', zIndex: 1 }}>
        
        {/* Left Side: Text Content */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', textAlign: 'left' }}>
          <motion.h2 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            style={{ fontSize: '1.5rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', fontWeight: '500' }}
          >
            Hello, I'm
          </motion.h2>

          <motion.h1 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            style={{ fontSize: 'clamp(2.5rem, 7vw, 4.5rem)', fontWeight: '800', lineHeight: 1.1, marginBottom: '1rem', whiteSpace: 'nowrap' }}
          >
            Krishna <span className="text-gradient">Bagul</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', maxWidth: '500px', marginBottom: '1.5rem', lineHeight: '1.6' }}
          >
            Data Science & Machine Learning Enthusiast. Passionate about AI, Deep Learning, and Building Real-World Projects.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            style={{ fontSize: 'clamp(1.2rem, 3vw, 1.8rem)', fontWeight: '600', color: 'var(--text-secondary)', marginBottom: '2.5rem', height: '60px' }}
          >
            <TypeAnimation
              sequence={[
                'Aspiring Data Scientist', 2000,
                'Machine Learning Enthusiast', 2000,
                'AI & ML Explorer', 2000,
                'Deep Learning Explorer', 2000,
                'Hackathon Participant', 2000,
                'Analytical Thinker', 2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '3rem' }}
          >
            <a href="#projects" className="btn btn-primary">
              <FolderGit2 size={20} />
              View Projects
            </a>
            <a href="/resume.pdf" className="btn btn-outline" target="_blank" rel="noopener noreferrer">
              <Download size={20} />
              Resume
            </a>
            <a href="#contact" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Mail size={20} />
              Contact
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}
          >
            <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>Connect</span>
            <div style={{ width: '40px', height: '1px', background: 'var(--text-secondary)', opacity: 0.5 }}></div>
            <a href="https://www.linkedin.com/in/krishnabagul/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)', transition: 'all 0.3s ease', cursor: 'pointer' }} onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--accent-blue)'; e.currentTarget.style.transform = 'translateY(-3px)'; }} onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.transform = 'translateY(0)'; }}>
              <FaLinkedin size={24} />
            </a>
            <a href="https://github.com/krishnabagul06" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)', transition: 'all 0.3s ease', cursor: 'pointer' }} onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text-primary)'; e.currentTarget.style.transform = 'translateY(-3px)'; }} onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.transform = 'translateY(0)'; }}>
              <SiGithub size={24} />
            </a>
            <a href="https://leetcode.com/u/Krishna_Bagul/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)', transition: 'all 0.3s ease', cursor: 'pointer' }} onMouseEnter={(e) => { e.currentTarget.style.color = '#FFA116'; e.currentTarget.style.transform = 'translateY(-3px)'; }} onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.transform = 'translateY(0)'; }}>
              <SiLeetcode size={24} />
            </a>
            <a href="https://www.instagram.com/kris.hna3790?igsh=cWswd3M3ODc4dXlz" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)', transition: 'all 0.3s ease', cursor: 'pointer' }} onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--accent-purple)'; e.currentTarget.style.transform = 'translateY(-3px)'; }} onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.transform = 'translateY(0)'; }}>
              <SiInstagram size={24} />
            </a>
            <a href="https://wa.me/qr/G4O7GCI6WL6TH1" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)', transition: 'all 0.3s ease', cursor: 'pointer' }} onMouseEnter={(e) => { e.currentTarget.style.color = '#25D366'; e.currentTarget.style.transform = 'translateY(-3px)'; }} onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.transform = 'translateY(0)'; }}>
              <FaWhatsapp size={24} />
            </a>
          </motion.div>
        </div>

        {/* Right Side: Photo with Floating Animation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: 'spring', stiffness: 100 }}
          style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}
        >
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            style={{ position: 'relative', width: '100%', maxWidth: '380px', aspectRatio: '4/5', borderRadius: '2rem', zIndex: 2 }}
          >
            <div style={{ position: 'absolute', inset: -15, background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))', borderRadius: '2.5rem', opacity: 0.4, filter: 'blur(20px)', zIndex: -1 }}></div>
            
            <div style={{ position: 'absolute', inset: 0, borderRadius: '2rem', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)', background: 'var(--bg-secondary)', border: '1px solid rgba(255,255,255,0.1)' }}>
              {/* Cropping from top and bottom evenly */}
              <img src={sittingPhoto} alt="Krishna Bagul" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center center', transform: 'scale(1.15)' }} />
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
