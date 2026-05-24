import { motion } from 'framer-motion';
import { Briefcase, Award, Calendar } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: 'Core Team Member',
      organization: 'GDG on Campus',
      duration: '2023 - Present',
      description: 'Organized and facilitated technical events, workshops, and study jams. Mentored peers in Web Development and Data Science fundamentals.',
      icon: <Award size={24} color="var(--accent-purple)" />
    },
    {
      role: 'Technical Event Organizer',
      organization: 'College Tech Fest',
      duration: '2023 - 2024',
      description: 'Coordinated logistics, managed technical infrastructure, and led a team of volunteers to ensure smooth execution of multiple coding competitions.',
      icon: <Calendar size={24} color="var(--accent-cyan)" />
    },
    {
      role: 'Hackathon Participant',
      organization: 'Various National Hackathons',
      duration: '2022 - Present',
      description: 'Collaborated with cross-functional teams to build innovative prototypes under intense time constraints. Won multiple accolades for creative problem-solving.',
      icon: <Briefcase size={24} color="var(--accent-blue)" />
    }
  ];

  return (
    <section id="experience" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Experience & <span className="text-gradient">Achievements</span>
        </motion.h2>

        <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto', marginTop: '4rem' }}>
          {/* Vertical Line */}
          <div style={{ position: 'absolute', left: '24px', top: 0, bottom: 0, width: '2px', background: 'var(--glass-border)', zIndex: 0 }}></div>

          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              style={{ display: 'flex', gap: '2rem', marginBottom: '3rem', position: 'relative', zIndex: 1 }}
            >
              <div style={{ flexShrink: 0, width: '50px', height: '50px', borderRadius: '50%', background: 'var(--bg-color)', border: '2px solid var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 15px rgba(59, 130, 246, 0.3)' }}>
                {exp.icon}
              </div>
              <div className="glass-card" style={{ flex: 1, padding: '2rem' }}>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>{exp.role}</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem', color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                  <span style={{ fontWeight: '600', color: 'var(--accent-purple)' }}>{exp.organization}</span>
                  <span>•</span>
                  <span>{exp.duration}</span>
                </div>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
