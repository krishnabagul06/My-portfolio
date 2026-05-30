import { motion } from 'framer-motion';
import { Trophy, Code, Cpu, Brain, Zap, Terminal, Rocket, Lightbulb, Network, ExternalLink } from 'lucide-react';

const Hackathons = () => {
  const hackathons = [
    {
      name: 'Smart India Hackathon 2025',
      type: 'National Mega Arena',
      tech: ['Problem Solving', 'Product Dev'],
      icon: <Trophy size={24} color="#f43f5e" />,
      color: '#f43f5e',
      link: '/certificates/SIH hackathon 2025.jpg'
    },
    {
      name: 'SKITECH INNOTHON 2K24',
      type: 'Innovation Hackathon',
      tech: ['IoT & AI', 'Smart Systems'],
      icon: <Cpu size={24} color="var(--accent-cyan)" />,
      color: 'var(--accent-cyan)',
      link: '/certificates/SKITECH INNOTHON.jpg'
    },
    {
      name: 'SKITECH INNOTHON 3.0',
      type: 'National Hackathon',
      tech: ['Machine Learning', 'Full Stack'],
      icon: <Rocket size={24} color="var(--accent-purple)" />,
      color: 'var(--accent-purple)',
      link: '/certificates/SKITECH INNOTHON 3.0.jpg'
    },
    {
      name: 'Pravah Hackathon 3.0',
      type: 'State Level Arena',
      tech: ['Problem Solving', 'Data Analytics'],
      icon: <Terminal size={24} color="var(--accent-blue)" />,
      color: 'var(--accent-blue)',
      link: '/certificates/Pravah hackathon 3.0 SVCI.jpg'
    },
    {
      name: 'TVISHI 1.0 Hackathon',
      type: 'Product Prototyping',
      tech: ['Generative AI', 'UI/UX'],
      icon: <Brain size={24} color="#ec4899" />,
      color: '#ec4899',
      link: '/certificates/TVISHI-1.0 IEEE 6-hour hackathon.jpg'
    },
    {
      name: 'MSME Idea Hackathon 5.0',
      type: 'National Ideation',
      tech: ['Business Intelligence', 'SaaS'],
      icon: <Lightbulb size={24} color="#eab308" />,
      color: '#eab308',
      link: '/certificates/MSME idea hackathon 5.0.jpg'
    },
    {
      name: 'Think IT Marathon',
      type: 'Endurance Coding',
      tech: ['Algorithms', 'Software Dev'],
      icon: <Code size={24} color="#10b981" />,
      color: '#10b981',
      link: '/certificates/Think it.jpg'
    },
    {
      name: 'BrainWars',
      type: 'Logic & Aptitude Quiz',
      tech: ['DSA', 'Analytical Skills'],
      icon: <Zap size={24} color="#f97316" />,
      color: '#f97316',
      link: '/certificates/Brain wars.jpg'
    },
    {
      name: 'Code O\' Phile',
      type: 'Competitive Programming',
      tech: ['C++', 'Python', 'Algorithms'],
      icon: <Network size={24} color="#3b82f6" />,
      color: '#3b82f6',
      link: '/certificates/Code O Phile coding Quiz Unstop.jpg'
    },
    {
      name: 'Placement Apti Quiz',
      type: 'Aptitude & Technical',
      tech: ['Core CS Concepts', 'QA'],
      icon: <Trophy size={24} color="#fbbf24" />,
      color: '#fbbf24',
      link: '/certificates/Placement Apti Quiz round Unstop.jpg'
    }
  ];

  const gridVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 90,
        damping: 15
      }
    }
  };

  return (
    <section 
      id="hackathons" 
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
      {/* Premium Multi-Color Glow Blobs */}
      <div style={{ position: 'absolute', top: '10%', left: '-5%', width: '450px', height: '450px', background: 'radial-gradient(circle, rgba(99, 102, 241, 0.06) 0%, transparent 70%)', pointerEvents: 'none' }}></div>
      <div style={{ position: 'absolute', bottom: '15%', right: '-5%', width: '450px', height: '450px', background: 'radial-gradient(circle, rgba(34, 211, 238, 0.06) 0%, transparent 70%)', pointerEvents: 'none' }}></div>

      <div className="container" style={{ maxWidth: '1200px' }}>
        <motion.div 
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ textAlign: 'center', marginBottom: '5.5rem' }}
        >
          <h2 className="responsive-title" style={{ fontSize: '3rem', fontWeight: '800', fontFamily: 'var(--font-display)', letterSpacing: '-0.8px' }}>
            🚀 Hackathons & <span className="text-gradient">Competitions</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '1.2rem', fontSize: '1.18rem', maxWidth: '650px', margin: '1.2rem auto 0 auto', lineHeight: 1.7, fontWeight: '400' }}>
            Building production-ready solutions, tackling complex algorithms, and winning trophies in competitive technical arenas. Click any card to view the official credentials.
          </p>
        </motion.div>

        <motion.div 
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '2.5rem' }}
        >
          {hackathons.map((hack, index) => (
            <motion.a
              key={index}
              href={hack.link}
              target="_blank"
              rel="noopener noreferrer"
              variants={itemVariants}
              whileHover={{ 
                y: -12,
                scale: 1.03,
                borderColor: hack.color,
                boxShadow: `0 25px 50px -12px ${hack.color}15, 0 0 20px 1px ${hack.color}10, 0 0 0 1px ${hack.color}30`
              }}
              className="glass-card responsive-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1.8rem',
                border: '1px solid var(--glass-border)',
                background: 'linear-gradient(145deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.01) 100%)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                borderRadius: '2.2rem',
                padding: '2.5rem 2.2rem',
                transition: 'border-color 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1), transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                position: 'relative',
                cursor: 'pointer',
                textDecoration: 'none',
                minHeight: '250px'
              }}
            >
              {/* Internal Accent Lighting */}
              <div style={{
                position: 'absolute',
                top: '-30px',
                right: '-30px',
                width: '130px',
                height: '130px',
                background: `radial-gradient(circle, ${hack.color}15 0%, transparent 70%)`,
                borderRadius: '50%',
                pointerEvents: 'none'
              }}></div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.8rem' }}>
                  <div style={{ 
                    width: '54px', 
                    height: '54px', 
                    borderRadius: '1.2rem', 
                    background: `${hack.color}10`, 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    border: `1px solid ${hack.color}25`,
                    boxShadow: `0 8px 24px -4px ${hack.color}20`
                  }}>
                    {hack.icon}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ 
                      fontSize: '0.76rem', 
                      color: hack.color, 
                      fontWeight: '800', 
                      textTransform: 'uppercase', 
                      letterSpacing: '0.8px',
                      background: `${hack.color}12`,
                      padding: '0.4rem 0.9rem',
                      borderRadius: '2rem',
                      border: `1px solid ${hack.color}20`,
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                    }}>
                      {hack.type}
                    </span>
                    <ExternalLink size={13} color={hack.color} style={{ opacity: 0.6 }} />
                  </div>
                </div>

                <h3 style={{ fontSize: '1.35rem', fontWeight: '800', color: 'var(--text-primary)', fontFamily: 'var(--font-display)', letterSpacing: '-0.4px', margin: 0, lineHeight: 1.4 }}>
                  {hack.name}
                </h3>
              </div>

              {/* Technologies list */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                {hack.tech.map((t, idx) => (
                  <span 
                    key={idx} 
                    style={{ 
                      fontSize: '0.82rem', 
                      background: 'rgba(255, 255, 255, 0.03)', 
                      border: '1px solid rgba(255, 255, 255, 0.06)', 
                      color: 'var(--text-secondary)', 
                      padding: '0.35rem 0.85rem',
                      borderRadius: '0.8rem',
                      fontWeight: '600',
                      letterSpacing: '0.2px',
                      transition: 'background 0.3s ease, border-color 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.06)';
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.15)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.06)';
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hackathons;
