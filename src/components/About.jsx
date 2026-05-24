import { motion } from 'framer-motion';
import { BrainCircuit, Users, Award, CalendarDays } from 'lucide-react';
import standingPhoto from '../assets/standing.jpg';

const StatCard = ({ icon: Icon, value, label, color }) => {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      style={{
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.05)',
        borderRadius: '1rem',
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.5rem',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '2px', background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}></div>
      <Icon size={28} color={color} style={{ marginBottom: '0.5rem' }} />
      <motion.h3 
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 100, delay: 0.2 }}
        style={{ fontSize: '2.5rem', margin: 0, color: 'var(--text-primary)', fontWeight: 'bold' }}
      >
        {value}
      </motion.h3>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0, fontWeight: '500', textAlign: 'center' }}>{label}</p>
    </motion.div>
  );
};

const About = () => {
  return (
    <section id="about" className="section" style={{ background: 'var(--bg-secondary)', position: 'relative' }}>
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          About <span className="text-gradient">Me</span>
        </motion.h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ position: 'relative', maxWidth: '450px', margin: '0 auto', width: '100%' }}
          >
            <div style={{ 
              position: 'relative', 
              borderRadius: '1.5rem', 
              overflow: 'hidden', 
              boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
              aspectRatio: '3/4'
            }}>
              {/* Using objectPosition center and scale to crop evenly */}
              <img src={standingPhoto} alt="Krishna Bagul" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center center', transform: 'scale(1.1)' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.4), transparent)', pointerEvents: 'none' }}></div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <p style={{ fontSize: '1.1rem', lineHeight: 1.8, color: 'var(--text-secondary)' }}>
                Hello! I'm <strong style={{ color: 'var(--text-primary)' }}>Krishna Bagul</strong>, an aspiring Data Scientist currently pursuing a B.Tech at SAGE University Indore, with a strong interest in Artificial Intelligence, Machine Learning, and Deep Learning. I enjoy transforming ideas into real-world solutions through technology and continuous learning.
              </p>
              <p style={{ fontSize: '1.1rem', lineHeight: 1.8, color: 'var(--text-secondary)' }}>
                Beyond academics, I serve as a <strong>Lead at the GDG Content & Community Club</strong> on Campus at SAGE University Indore and also as the <strong>Treasurer of the Tech Club at Sunstone</strong>. I actively participate in hackathons, tech events, and project development to enhance my practical knowledge and technical expertise.
              </p>
              <p style={{ fontSize: '1.1rem', lineHeight: 1.8, color: 'var(--text-secondary)' }}>
                My goal is to build impactful AI-driven solutions while continuously growing as a developer, problem solver, and technology enthusiast.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1.5rem', marginTop: '1rem' }}>
              <StatCard icon={Award} value="5+" label="Hackathons" color="#3b82f6" />
              <StatCard icon={CalendarDays} value="10+" label="Tech Events" color="#a855f7" />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginTop: '1rem' }}>
              <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '1.5rem' }}>
                <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-blue)', flexShrink: 0 }}>
                  <BrainCircuit size={28} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>AI & Data Science</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0, lineHeight: '1.5' }}>Exploring patterns, predictive modeling, and intelligent systems.</p>
                </div>
              </div>

              <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '1.5rem' }}>
                <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: 'rgba(34, 211, 238, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-cyan)', flexShrink: 0 }}>
                  <Users size={28} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Community & Leadership</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0, lineHeight: '1.5' }}>Lead at GDG Content & Community Club at SAGE University Indore & Treasurer of the Tech Club at Sunstone.</p>
                </div>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
