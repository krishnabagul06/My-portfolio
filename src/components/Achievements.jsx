import { motion } from 'framer-motion';
import { Trophy, Award, BadgeCheck, FileCheck, ExternalLink } from 'lucide-react';

const Achievements = () => {
  const achievements = [
    {
      title: 'Tech First Quiz',
      detail: '3rd Position',
      description: 'Secured 3rd place in the competitive Tech First Quiz, showcasing rapid problem-solving and comprehensive technology knowledge.',
      color: '#fbbf24', // Gold
      icon: <Trophy size={28} color="#fbbf24" />,
      bgGlow: 'rgba(251, 191, 36, 0.08)',
      link: '/certificates/TECH FIRST QUIZ 3rd position.jpg'
    },
    {
      title: 'Yash Technologies Industry Visit',
      detail: 'Management Badge',
      description: 'Awarded the management badge for active engagement, system understanding, and leadership during the Yash Technologies industry visit.',
      color: '#a855f7', // Purple
      icon: <BadgeCheck size={28} color="#a855f7" />,
      bgGlow: 'rgba(168, 85, 247, 0.08)',
      link: '/certificates/Manage an industry visit to Yash_Technologies.jpg'
    },
    {
      title: 'Oracle OCI AI Foundations',
      detail: 'Associate Certification',
      description: 'Earned the Oracle Cloud Infrastructure AI Foundations Associate credentials, validating understanding of core AI/ML concepts on Oracle Cloud.',
      color: '#f97316', // Orange
      icon: <Award size={28} color="#f97316" />,
      bgGlow: 'rgba(249, 115, 22, 0.08)',
      link: '/certificates/Oracle cloud infrastructure 2025 Certified AI Foundations Associate.jpg'
    },
    {
      title: 'Data Science & ML Entrance Test',
      detail: 'Score: 98/100',
      description: 'Achieved an outstanding score of 98 out of 100, demonstrating deep foundational strength in advanced mathematics, algorithms, and data science principles.',
      color: '#22d3ee', // Cyan
      icon: <FileCheck size={28} color="#22d3ee" />,
      bgGlow: 'rgba(34, 211, 238, 0.08)',
      link: '/certificates/Test for the Data Science and Machine learning.jpg'
    }
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        type: 'spring',
        stiffness: 90,
        damping: 15
      }
    })
  };

  return (
    <section id="achievements" className="section" style={{ background: 'var(--bg-secondary)', position: 'relative', overflow: 'hidden', padding: '8rem 0' }}>
      {/* Premium Ambient Background Lights */}
      <div style={{ position: 'absolute', top: '-10%', right: '10%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(168, 85, 247, 0.08) 0%, transparent 70%)', pointerEvents: 'none' }}></div>
      <div style={{ position: 'absolute', bottom: '-10%', left: '10%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, transparent 70%)', pointerEvents: 'none' }}></div>

      <div className="container" style={{ maxWidth: '1200px' }}>
        <motion.div 
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ textAlign: 'center', marginBottom: '5rem' }}
        >
          <h2 className="responsive-title" style={{ fontSize: '2.8rem', fontWeight: '800', fontFamily: 'var(--font-display)', letterSpacing: '-0.5px' }}>
            🏆 Achievements & <span className="text-gradient">Recognition</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '1.2rem', fontSize: '1.15rem', maxWidth: '600px', margin: '1.2rem auto 0 auto', lineHeight: 1.6 }}>
            Milestones, scores, and honors earned throughout my academic and professional journey. Click any card to instantly open the certificate.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2.5rem' }}>
          {achievements.map((ach, idx) => (
            <motion.a
              key={idx}
              href={ach.link}
              target="_blank"
              rel="noopener noreferrer"
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              whileHover={{ 
                y: -12,
                scale: 1.02,
                borderColor: ach.color,
                boxShadow: `0 20px 40px ${ach.bgGlow}, 0 0 0 1px ${ach.color}30`
              }}
              className="glass-card responsive-card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem',
                border: '1px solid var(--glass-border)',
                background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                borderRadius: '2rem',
                padding: '2.5rem 2rem',
                transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
                position: 'relative',
                overflow: 'hidden',
                cursor: 'pointer',
                textDecoration: 'none'
              }}
            >
              {/* Card Ambient Glow (Behind content) */}
              <div style={{
                position: 'absolute',
                top: '-30px',
                right: '-30px',
                width: '120px',
                height: '120px',
                background: `radial-gradient(circle, ${ach.color}15 0%, transparent 70%)`,
                borderRadius: '50%',
                pointerEvents: 'none'
              }}></div>

              {/* Glowing Top Border Segment */}
              <div style={{ position: 'absolute', top: 0, left: '10%', right: '10%', height: '3px', background: `linear-gradient(90deg, transparent, ${ach.color}, transparent)` }}></div>

              {/* Icon & External link Badge */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ 
                  width: '60px', 
                  height: '60px', 
                  borderRadius: '1.25rem', 
                  background: 'rgba(255,255,255,0.03)', 
                  border: `1px solid rgba(255,255,255,0.05)`,
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.2)'
                }}>
                  {ach.icon}
                </div>

                <div 
                  className="view-cert-badge"
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '0.4rem', 
                    fontSize: '0.78rem', 
                    fontWeight: '700', 
                    color: ach.color, 
                    background: `${ach.color}15`, 
                    padding: '0.4rem 0.8rem', 
                    borderRadius: '2rem',
                    letterSpacing: '0.5px',
                    textTransform: 'uppercase',
                    boxShadow: `0 4px 12px ${ach.bgGlow}`,
                    transition: 'all 0.3s ease'
                  }}
                >
                  Verify <ExternalLink size={12} />
                </div>
              </div>

              {/* Title & Detail Block */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <h3 style={{ fontSize: '1.35rem', fontWeight: '800', color: 'var(--text-primary)', fontFamily: 'var(--font-display)', letterSpacing: '-0.3px', margin: 0, lineHeight: 1.2 }}>
                  {ach.title}
                </h3>
                <span style={{ fontSize: '0.92rem', color: ach.color, fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  {ach.detail}
                </span>
              </div>

              {/* Description */}
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.98rem', lineHeight: 1.7, margin: 0, fontWeight: '400' }}>
                {ach.description}
              </p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
