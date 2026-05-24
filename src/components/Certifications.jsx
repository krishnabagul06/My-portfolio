import { motion } from 'framer-motion';
import { Award, Star } from 'lucide-react';

const Certifications = () => {
  const certs = [
    {
      title: 'Machine Learning Specialization',
      issuer: 'DeepLearning.AI',
      date: 'Jan 2024',
      icon: <Award size={32} />
    },
    {
      title: 'Full-Stack Web Development',
      issuer: 'Coursera',
      date: 'Aug 2023',
      icon: <Star size={32} />
    },
    {
      title: 'Data Science Bootcamp',
      issuer: 'Kaggle',
      date: 'Mar 2023',
      icon: <Award size={32} />
    }
  ];

  return (
    <section className="section" style={{ background: 'var(--bg-color)' }}>
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          My <span className="text-gradient">Certifications</span>
        </motion.h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
          {certs.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card"
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '1rem' }}
            >
              <div style={{ width: '70px', height: '70px', borderRadius: '50%', background: 'rgba(168, 85, 247, 0.1)', color: 'var(--accent-purple)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {cert.icon}
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '600' }}>{cert.title}</h3>
              <p style={{ color: 'var(--text-secondary)' }}>{cert.issuer}</p>
              <span style={{ fontSize: '0.9rem', color: 'var(--accent-blue)', fontWeight: '500' }}>{cert.date}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
