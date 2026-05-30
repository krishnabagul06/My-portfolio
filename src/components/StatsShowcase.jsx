import { motion } from 'framer-motion';
import { Trophy, Award, FileCheck, Globe, Users, Briefcase } from 'lucide-react';

const StatsShowcase = () => {
  const stats = [
    {
      value: '38+',
      label: 'Certificates Earned',
      icon: <Award size={26} color="#a855f7" />,
      color: '#a855f7',
      bgGlow: 'rgba(168, 85, 247, 0.06)'
    },
    {
      value: '15+',
      label: 'Technical Certifications',
      icon: <FileCheck size={26} color="#3b82f6" />,
      color: '#3b82f6',
      bgGlow: 'rgba(59, 130, 246, 0.06)'
    },
    {
      value: '12+',
      label: 'Hackathons & Contests',
      icon: <Trophy size={26} color="#ec4899" />,
      color: '#ec4899',
      bgGlow: 'rgba(236, 72, 153, 0.06)'
    },
    {
      value: '3',
      label: 'Leadership Positions',
      icon: <Users size={26} color="#fbbf24" />,
      color: '#fbbf24',
      bgGlow: 'rgba(251, 191, 36, 0.06)'
    },
    {
      value: '1',
      label: 'Global Vendor (Oracle)',
      icon: <Globe size={26} color="#f97316" />,
      color: '#f97316',
      bgGlow: 'rgba(249, 115, 22, 0.06)'
    },
    {
      value: '1',
      label: 'Internship Completed',
      icon: <Briefcase size={26} color="#22d3ee" />,
      color: '#22d3ee',
      bgGlow: 'rgba(34, 211, 238, 0.06)'
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 90,
        damping: 14
      }
    }
  };

  return (
    <section 
      className="section" 
      style={{ 
        background: 'var(--bg-color)', 
        position: 'relative', 
        overflow: 'hidden', 
        padding: '6rem 0 3rem 0',
        backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px)',
        backgroundSize: '24px 24px'
      }}
    >
      {/* Light highlights */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '600px', height: '400px', background: 'radial-gradient(circle, rgba(168, 85, 247, 0.04) 0%, transparent 70%)', pointerEvents: 'none' }}></div>

      <div className="container" style={{ maxWidth: '1200px' }}>
        
        {/* Sleek Subtitle Header */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <span style={{ 
            fontSize: '0.85rem', 
            fontWeight: '800', 
            textTransform: 'uppercase', 
            letterSpacing: '2px', 
            color: 'var(--accent-blue)',
            background: 'rgba(59, 130, 246, 0.08)',
            padding: '0.5rem 1.2rem',
            borderRadius: '2rem',
            border: '1px solid rgba(59, 130, 246, 0.15)'
          }}>
            Key Impact Metrics
          </span>
          <h2 className="responsive-title" style={{ fontSize: '2.2rem', fontWeight: '800', fontFamily: 'var(--font-display)', letterSpacing: '-0.5px', marginTop: '1.5rem', marginBottom: 0 }}>
            My Professional <span className="text-gradient">Footprint</span>
          </h2>
        </motion.div>

        {/* Grid Container */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="stats-grid-container"
          style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', 
            gap: '1.5rem' 
          }}
        >
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ 
                y: -8,
                borderColor: stat.color,
                boxShadow: `0 15px 35px ${stat.color}12, 0 0 0 1px ${stat.color}15`
              }}
              className="responsive-card stats-card-layout"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)',
                border: '1px solid var(--glass-border)',
                borderRadius: '1.8rem',
                padding: '2.2rem 1.5rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                gap: '0.8rem',
                position: 'relative',
                overflow: 'hidden',
                transition: 'border-color 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                cursor: 'default'
              }}
            >
              {/* Radial Accent Glow inside card */}
              <div style={{
                position: 'absolute',
                top: '-30px',
                right: '-30px',
                width: '100px',
                height: '100px',
                background: `radial-gradient(circle, ${stat.color}10 0%, transparent 70%)`,
                borderRadius: '50%',
                pointerEvents: 'none'
              }}></div>

              {/* Glowing Top Indicator bar */}
              <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '3px', background: stat.color }}></div>

              {/* Icon Container */}
              <div style={{ 
                width: '50px', 
                height: '50px', 
                borderRadius: '1.1rem', 
                background: `${stat.color}10`, 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                border: `1px solid ${stat.color}20`,
                marginBottom: '0.3rem',
                boxShadow: `0 6px 20px -4px ${stat.color}15`,
                flexShrink: 0
              }}>
                {stat.icon}
              </div>

              {/* Stat Text Block */}
              <div className="stats-text-block" style={{ width: '100%' }}>
                {/* Stat Value */}
                <h3 className="stats-number" style={{ 
                  fontSize: '2.4rem', 
                  fontWeight: '800', 
                  fontFamily: 'var(--font-display)', 
                  color: 'var(--text-primary)', 
                  margin: 0,
                  lineHeight: 1.1,
                  letterSpacing: '-0.5px'
                }}>
                  {stat.value}
                </h3>

                {/* Stat Label */}
                <p style={{ 
                  color: 'var(--text-secondary)', 
                  fontSize: '0.88rem', 
                  fontWeight: '600', 
                  margin: 0,
                  lineHeight: 1.3
                }}>
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default StatsShowcase;
