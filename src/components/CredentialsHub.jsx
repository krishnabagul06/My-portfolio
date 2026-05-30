import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Star, Flame, Sparkles, Binary, Network, Eye, Layers, Brain, Database, Shield, Monitor, ExternalLink, Cpu } from 'lucide-react';

const CredentialsHub = () => {
  const [activeTab, setActiveTab] = useState('certifications');

  const tabs = [
    { id: 'certifications', label: '📚 Certifications', color: 'var(--accent-purple)' },
    { id: 'workshops', label: '🔬 Workshops & Bootcamps', color: 'var(--accent-cyan)' }
  ];

  const certifications = [
    {
      title: 'Oracle OCI AI Foundations',
      issuer: 'Oracle Cloud Infrastructure 2025',
      date: 'Associate Cert',
      icon: <Award size={26} color="var(--accent-purple)" />,
      badge: 'Cloud & AI',
      link: '/certificates/Oracle cloud infrastructure 2025 Certified AI Foundations Associate.jpg'
    },
    {
      title: 'Deep Learning',
      issuer: 'Advanced Credentials',
      date: 'Neural Nets',
      icon: <Network size={26} color="var(--accent-purple)" />,
      badge: 'DL',
      link: '/certificates/Introduction to Deep Learning.jpg'
    },
    {
      title: 'Data Science Certification',
      issuer: 'Learning & Certifications',
      date: 'Core Training',
      icon: <Layers size={26} color="var(--accent-purple)" />,
      badge: 'Analytics',
      link: '/certificates/Introduction to Data Science.jpg'
    },
    {
      title: 'Artificial Intelligence Certification',
      issuer: 'Professional Certifications',
      date: 'Core Training',
      icon: <Sparkles size={26} color="var(--accent-purple)" />,
      badge: 'AI Systems',
      link: '/certificates/Introduction to Introduction to Artificial Intelligence.jpg'
    },
    {
      title: 'Natural Language Processing (NLP)',
      issuer: 'Specialized Credentials',
      date: 'Advanced',
      icon: <Brain size={26} color="var(--accent-purple)" />,
      badge: 'NLP',
      link: '/certificates/Introduction to Natural Language Processing.jpg'
    },
    {
      title: 'Robotic Process Automation (RPA)',
      issuer: 'Automation Academy',
      date: 'Process Automation',
      icon: <Cpu size={26} color="var(--accent-purple)" />,
      badge: 'RPA',
      link: '/certificates/Introduction to Robotic Proccess Automation.jpg'
    },
    {
      title: 'Google Cloud Gen AI Study Jam 24',
      issuer: 'Google Developer Groups',
      date: 'Jam Badge',
      icon: <Flame size={26} color="var(--accent-purple)" />,
      badge: 'GenAI Study',
      link: '/certificates/Gen AI study jam 24.jpg'
    },
    {
      title: 'Python Training',
      issuer: 'Technical Credentials',
      date: 'Core Training',
      icon: <Binary size={26} color="var(--accent-purple)" />,
      badge: 'Language',
      link: '/certificates/Python.jpg'
    },
    {
      title: 'C Programming Mastery',
      issuer: 'Systems Programming',
      date: 'Core Language',
      icon: <Shield size={26} color="var(--accent-purple)" />,
      badge: 'Systems',
      link: '/certificates/C programming.jpg'
    },
    {
      title: 'HTML & CSS Architecture',
      issuer: 'Web Credentials',
      date: 'Core Web',
      icon: <Monitor size={26} color="var(--accent-purple)" />,
      badge: 'Frontend',
      link: '/certificates/HTML.jpg'
    },
    {
      title: 'Computer Vision',
      issuer: 'Specialized Training',
      date: 'OpenCV / PyTorch',
      icon: <Eye size={26} color="var(--accent-purple)" />,
      badge: 'CV',
      link: '/certificates/Computer Vision.jpg'
    },
    {
      title: 'Full Stack Development',
      issuer: 'Coding Blocks Summer Training',
      date: 'Web & Databases',
      icon: <Monitor size={26} color="var(--accent-purple)" />,
      badge: 'Full Stack',
      link: '/certificates/Full stack development Coding blocks.jpg'
    }
  ];

  const workshops = [
    {
      title: 'AI & Deep Learning Workshop',
      organizer: 'Applied Labs',
      date: 'Bootcamp',
      icon: <Network size={26} color="var(--accent-cyan)" />,
      badge: 'Deep Learning',
      link: '/certificates/AI and Deep learning workshop.jpg'
    },
    {
      title: 'Power BI Business Analytics Workshop',
      organizer: 'Data Analytics Division',
      date: 'Interactive Dashboards',
      icon: <Layers size={26} color="var(--accent-cyan)" />,
      badge: 'Data Viz',
      link: '/certificates/powerBI.jpg'
    },
    {
      title: 'CISCO Packet Tracer Administration',
      organizer: 'Networking Academy',
      date: 'Routing & Switching',
      icon: <Monitor size={26} color="var(--accent-cyan)" />,
      badge: 'Networking',
      link: '/certificates/CISCO.jpg'
    },
    {
      title: 'Hack Tour India',
      organizer: 'Hackathon & Dev Tour 2025',
      date: 'National Tour',
      icon: <Flame size={26} color="var(--accent-cyan)" />,
      badge: 'Community',
      link: '/certificates/Hack Tour India 2025.jpg'
    },
    {
      title: 'Prompt Engineering Bootcamp',
      organizer: 'LLM & Prompting Labs',
      date: 'Generative AI',
      icon: <Brain size={26} color="var(--accent-cyan)" />,
      badge: 'Advanced AI',
      link: '/certificates/Prompt engineering bootcamp letsupgrade.jpg'
    },
    {
      title: 'Introduction to GenAI & Prompting',
      organizer: 'LetsUpgrade Academy',
      date: 'Generative Models',
      icon: <Sparkles size={26} color="var(--accent-cyan)" />,
      badge: 'GenAI Foundations',
      link: '/certificates/Introduction to GenAI and prompting Letsupgrade.jpg'
    }
  ];

  const currentColor = activeTab === 'certifications' ? 'var(--accent-purple)' : 'var(--accent-cyan)';
  const currentGlow = activeTab === 'certifications' ? 'rgba(168, 85, 247, 0.15)' : 'rgba(34, 211, 238, 0.15)';

  const gridVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 35, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { type: 'spring', stiffness: 90, damping: 14 }
    }
  };

  return (
    <section 
      id="credentials" 
      className="section" 
      style={{ 
        background: 'var(--bg-color)', 
        position: 'relative', 
        overflow: 'hidden', 
        padding: '9rem 0',
        backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px)',
        backgroundSize: '24px 24px'
      }}
    >
      {/* Dynamic Ambient Background Mesh */}
      <div style={{ position: 'absolute', top: '25%', left: '50%', transform: 'translateX(-50%)', width: '550px', height: '550px', background: `radial-gradient(circle, ${currentColor}06 0%, transparent 70%)`, pointerEvents: 'none', transition: 'background 0.5s ease' }}></div>

      <div className="container" style={{ maxWidth: '1200px' }}>
        <motion.div 
          className="section-title"
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '4.5rem' }}
        >
          <h2 className="responsive-title" style={{ fontSize: '3rem', fontWeight: '800', fontFamily: 'var(--font-display)', letterSpacing: '-0.8px' }}>
            📚 Credentials & <span className="text-gradient">Workshops</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '1.2rem', fontSize: '1.18rem', maxWidth: '650px', margin: '1.2rem auto 0 auto', lineHeight: 1.7 }}>
            My technical certifications, specialized workshops, and immersive training bootcamps. Click any card to instantly open the certificate.
          </p>
        </motion.div>

        {/* Tab Selector */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.2rem', marginBottom: '5rem', flexWrap: 'wrap' }}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '0.95rem 2rem',
                borderRadius: '2rem',
                border: '1px solid',
                borderColor: activeTab === tab.id ? tab.color : 'rgba(255,255,255,0.06)',
                background: activeTab === tab.id ? `linear-gradient(135deg, ${tab.color}25 0%, ${tab.color}05 100%)` : 'rgba(255,255,255,0.02)',
                color: activeTab === tab.id ? 'var(--text-primary)' : 'var(--text-secondary)',
                fontWeight: '700',
                cursor: 'pointer',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                backdropFilter: 'blur(16px)',
                letterSpacing: '0.4px',
                fontSize: '0.95rem',
                boxShadow: activeTab === tab.id ? `0 10px 30px -4px ${tab.color}25, 0 0 1px ${tab.color}20` : 'none'
              }}
              onMouseEnter={(e) => {
                if (activeTab !== tab.id) {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                  e.currentTarget.style.color = 'var(--text-primary)';
                }
              }}
              onMouseLeave={(e) => {
                if (activeTab !== tab.id) {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
                  e.currentTarget.style.color = 'var(--text-secondary)';
                }
              }}
            >
              {tab.id === 'certifications' ? <Award size={18} /> : <Sparkles size={18} />}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Grid display with AnimatePresence */}
        <div style={{ minHeight: '400px' }}>
          <AnimatePresence mode="wait">
            {activeTab === 'certifications' ? (
              <motion.div
                key="certifications"
                variants={gridVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="credentials-grid"
                style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', 
                  gap: '2.5rem' 
                }}
              >
                {certifications.map((cert, index) => (
                  <motion.a
                    key={index}
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    variants={cardVariants}
                    whileHover={{ 
                      y: -12,
                      scale: 1.03,
                      borderColor: 'var(--accent-purple)',
                      boxShadow: '0 25px 50px -12px rgba(168, 85, 247, 0.15), 0 0 20px 1px rgba(168, 85, 247, 0.10), 0 0 0 1px rgba(168, 85, 247, 0.20)'
                    }}
                    className="glass-card responsive-card"
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1.5rem',
                      border: '1px solid var(--glass-border)',
                      background: 'linear-gradient(145deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)',
                      backdropFilter: 'blur(20px)',
                      WebkitBackdropFilter: 'blur(20px)',
                      borderRadius: '2.2rem',
                      padding: '2.5rem 2.2rem',
                      position: 'relative',
                      overflow: 'hidden',
                      transition: 'border-color 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1), transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                      cursor: 'pointer',
                      textDecoration: 'none',
                      minHeight: '220px'
                    }}
                  >
                    {/* Card Radial Glow */}
                    <div style={{
                      position: 'absolute',
                      top: '-30px',
                      right: '-30px',
                      width: '100px',
                      height: '100px',
                      background: 'radial-gradient(circle, rgba(168, 85, 247, 0.12) 0%, transparent 70%)',
                      borderRadius: '50%',
                      pointerEvents: 'none'
                    }}></div>

                    {/* Badge Pill and External Link Indicator */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ 
                        fontSize: '0.74rem', 
                        color: 'var(--accent-purple)', 
                        background: 'rgba(168, 85, 247, 0.12)', 
                        padding: '0.4rem 0.85rem',
                        borderRadius: '2rem',
                        fontWeight: '800',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px',
                        border: '1px solid rgba(168, 85, 247, 0.15)'
                      }}>
                        {cert.badge}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.76rem', color: 'var(--accent-purple)', fontWeight: '700' }}>
                        <span>Verify</span>
                        <ExternalLink size={12} color="var(--accent-purple)" style={{ opacity: 0.8 }} />
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'center' }}>
                      <div style={{ 
                        width: '52px', 
                        height: '52px', 
                        borderRadius: '1.1rem', 
                        background: 'rgba(255,255,255,0.03)', 
                        border: '1px solid rgba(255,255,255,0.05)',
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        flexShrink: 0,
                        boxShadow: '0 8px 24px -4px rgba(0, 0, 0, 0.2)'
                      }}>
                        {cert.icon}
                      </div>
                      <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-primary)', fontFamily: 'var(--font-display)', letterSpacing: '-0.3px', lineHeight: 1.4, margin: 0 }}>
                        {cert.title}
                      </h3>
                    </div>

                    <div className="credentials-card-bottom" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '0.8rem', borderTop: '1px solid rgba(255,255,255,0.05)', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                      <span style={{ fontWeight: '500' }}>{cert.issuer}</span>
                      <span style={{ color: 'var(--accent-purple)', fontWeight: '700' }}>{cert.date}</span>
                    </div>
                  </motion.a>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="workshops"
                variants={gridVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="credentials-grid"
                style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', 
                  gap: '2.5rem' 
                }}
              >
                {workshops.map((ws, index) => (
                  <motion.a
                    key={index}
                    href={ws.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    variants={cardVariants}
                    whileHover={{ 
                      y: -12,
                      scale: 1.03,
                      borderColor: 'var(--accent-cyan)',
                      boxShadow: '0 25px 50px -12px rgba(34, 211, 238, 0.15), 0 0 20px 1px rgba(34, 211, 238, 0.10), 0 0 0 1px rgba(34, 211, 238, 0.20)'
                    }}
                    className="glass-card responsive-card"
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1.5rem',
                      border: '1px solid var(--glass-border)',
                      background: 'linear-gradient(145deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)',
                      backdropFilter: 'blur(20px)',
                      WebkitBackdropFilter: 'blur(20px)',
                      borderRadius: '2.2rem',
                      padding: '2.5rem 2.2rem',
                      position: 'relative',
                      overflow: 'hidden',
                      transition: 'border-color 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1), transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                      cursor: 'pointer',
                      textDecoration: 'none',
                      minHeight: '220px'
                    }}
                  >
                    {/* Card Radial Glow */}
                    <div style={{
                      position: 'absolute',
                      top: '-30px',
                      right: '-30px',
                      width: '100px',
                      height: '100px',
                      background: 'radial-gradient(circle, rgba(34, 211, 238, 0.12) 0%, transparent 70%)',
                      borderRadius: '50%',
                      pointerEvents: 'none'
                    }}></div>

                    {/* Badge Pill and External Link Indicator */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ 
                        fontSize: '0.74rem', 
                        color: 'var(--accent-cyan)', 
                        background: 'rgba(34, 211, 238, 0.12)', 
                        padding: '0.4rem 0.85rem',
                        borderRadius: '2rem',
                        fontWeight: '800',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px',
                        border: '1px solid rgba(34, 211, 238, 0.15)'
                      }}>
                        {ws.badge}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.76rem', color: 'var(--accent-cyan)', fontWeight: '700' }}>
                        <span>Verify</span>
                        <ExternalLink size={12} color="var(--accent-cyan)" style={{ opacity: 0.8 }} />
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'center' }}>
                      <div style={{ 
                        width: '52px', 
                        height: '52px', 
                        borderRadius: '1.1rem', 
                        background: 'rgba(255,255,255,0.03)', 
                        border: '1px solid rgba(255,255,255,0.05)',
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        flexShrink: 0,
                        boxShadow: '0 8px 24px -4px rgba(0, 0, 0, 0.2)'
                      }}>
                        {ws.icon}
                      </div>
                      <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-primary)', fontFamily: 'var(--font-display)', letterSpacing: '-0.3px', lineHeight: 1.4, margin: 0 }}>
                        {ws.title}
                      </h3>
                    </div>

                    <div className="credentials-card-bottom" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: '0.8rem', borderTop: '1px solid rgba(255,255,255,0.05)', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                      <span style={{ fontWeight: '500' }}>{ws.organizer}</span>
                      <span style={{ color: 'var(--accent-cyan)', fontWeight: '700' }}>{ws.date}</span>
                    </div>
                  </motion.a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default CredentialsHub;
