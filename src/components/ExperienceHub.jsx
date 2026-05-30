import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Users, Calendar, Award, GraduationCap, MapPin, ChevronRight, ExternalLink } from 'lucide-react';

const ExperienceHub = () => {
  const [activeTab, setActiveTab] = useState('professional');

  const categories = [
    { id: 'professional', label: '💼 Experience', color: 'var(--accent-blue)', colorGlow: 'rgba(59, 130, 246, 0.15)' },
    { id: 'leadership', label: '👨‍💼 Leadership', color: 'var(--accent-purple)', colorGlow: 'rgba(168, 85, 247, 0.15)' },
    { id: 'organizing', label: '🎯 Event Organizing', color: 'var(--accent-cyan)', colorGlow: 'rgba(34, 211, 238, 0.15)' }
  ];

  const content = {
    professional: [
      {
        role: 'Python Intern',
        organization: 'CodSoft',
        duration: 'Duration: 1 Month',
        location: 'Remote',
        details: [
          'Developed robust backend solutions and automation scripts using Python.',
          'Built projects involving data manipulation, algorithms, and logical problem-solving.',
          'Gained hands-on experience in structure, file processing, and software development practices.'
        ],
        icon: <Briefcase size={22} color="var(--accent-blue)" />,
        link: '/certificates/CodSoft internship certificate.jpg'
      },
      {
        role: 'Full Stack Development Summer Training',
        organization: 'Industrial Training Institute',
        duration: 'Duration: 2 Months',
        location: 'Indore',
        details: [
          'Underwent intensive training in frontend and backend development stacks.',
          'Developed fully responsive, end-to-end web applications with interactive databases.',
          'Learned security principles, responsive styling configurations, and clean programming paradigms.'
        ],
        icon: <GraduationCap size={22} color="var(--accent-blue)" />,
        link: '/certificates/Full stack development Coding blocks.jpg'
      }
    ],
    leadership: [
      {
        role: 'GDG Founding Team Member',
        organization: 'Google Developer Groups on Campus (SAGE)',
        duration: '2023 - Present',
        location: 'SAGE University Indore',
        details: [
          'Assisted in setting up the founding structure, guidelines, and pathways of GDG on campus.',
          'Fostered a tech-first peer learning environment for student programmers.',
          'Established collaborations across multiple technical clubs on campus.'
        ],
        icon: <Award size={22} color="var(--accent-purple)" />,
        link: '/certificates/GDG.jpg'
      },
      {
        role: 'GDG Event Team Core Member',
        organization: 'Google Developer Groups on Campus (SAGE)',
        duration: '2023 - Present',
        location: 'SAGE University Indore',
        details: [
          'Coordinated hostings, logistics, operations, and platform management for events.',
          'Managed teams of student volunteers to execute coding workshops and expert tech talk shows.'
        ],
        icon: <Users size={22} color="var(--accent-purple)" />,
        link: '/certificates/GDG Event team core member.jpg'
      },
      {
        role: 'GDG Content & Community Team Lead',
        organization: 'Google Developer Groups on Campus (SAGE)',
        duration: '2023 - Present',
        location: 'SAGE University Indore',
        details: [
          'Directed marketing strategies, social messaging systems, and community relationship pipelines.',
          'Authored descriptive guides and informational materials for upcoming dev bootcamps.'
        ],
        icon: <Award size={22} color="var(--accent-purple)" />,
        link: '/certificates/Content and Community lead at GDG.jpg'
      }
    ],
    organizing: [
      {
        role: 'SAGE Ideation Week Coordinator',
        organization: 'SAGE University Indore',
        duration: '2024',
        location: 'SAGE University Indore',
        details: [
          'Organized brainstorming labs and pitching events for budding student entrepreneurs.',
          'Collaborated with university leaders and judges to evaluate business models, tech stacks, and presentations.'
        ],
        icon: <Calendar size={22} color="var(--accent-cyan)" />,
        link: '/certificates/ideation week.jpg'
      },
      {
        role: 'Udbhav\'26 Organizing Committee Member',
        organization: 'SAGE University Indore',
        duration: '2026',
        location: 'SAGE University Indore',
        details: [
          'Contributing to the logistics, layout setup, and scheduling workflows for the flagship cultural and tech festival.',
          'Supervising volunteer allocations and budget distributions for distinct staging activities.'
        ],
        icon: <Users size={22} color="var(--accent-cyan)" />,
        link: '/certificates/Udbhav 2026.jpg'
      }
    ]
  };

  const activeCategory = categories.find(cat => cat.id === activeTab);
  const activeColor = activeCategory?.color || 'var(--accent-blue)';
  const activeGlow = activeCategory?.colorGlow || 'rgba(59, 130, 246, 0.15)';

  return (
    <section 
      id="experience" 
      className="section" 
      style={{ 
        background: 'var(--bg-secondary)', 
        position: 'relative', 
        overflow: 'hidden', 
        padding: '9rem 0',
        backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px)',
        backgroundSize: '24px 24px'
      }}
    >
      {/* Light highlights */}
      <div style={{ position: 'absolute', top: '10%', left: '-5%', width: '500px', height: '500px', background: `radial-gradient(circle, ${activeColor}08 0%, transparent 70%)`, pointerEvents: 'none', transition: 'background 0.5s ease' }}></div>
      <div style={{ position: 'absolute', bottom: '5%', right: '-5%', width: '500px', height: '500px', background: `radial-gradient(circle, ${activeColor}08 0%, transparent 70%)`, pointerEvents: 'none', transition: 'background 0.5s ease' }}></div>

      <div className="container" style={{ maxWidth: '1000px' }}>
        <motion.div 
          className="section-title"
          initial={{ opacity: 0, y: -25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '4.5rem' }}
        >
          <h2 className="responsive-title" style={{ fontSize: '3rem', fontWeight: '800', fontFamily: 'var(--font-display)', letterSpacing: '-0.8px' }}>
            💼 Experience & <span className="text-gradient">Leadership Hub</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '1.2rem', fontSize: '1.18rem', maxWidth: '650px', margin: '1.2rem auto 0 auto', lineHeight: 1.7 }}>
            My professional career, student organizations, and large event management credentials. Click any card to open the certificate.
          </p>
        </motion.div>

        {/* Dynamic Tab Buttons */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.2rem', marginBottom: '5rem', flexWrap: 'wrap' }}>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              style={{
                padding: '0.95rem 2rem',
                borderRadius: '2rem',
                border: '1px solid',
                borderColor: activeTab === cat.id ? cat.color : 'rgba(255,255,255,0.06)',
                background: activeTab === cat.id ? `linear-gradient(135deg, ${cat.color}25 0%, ${cat.color}05 100%)` : 'rgba(255,255,255,0.02)',
                color: activeTab === cat.id ? 'var(--text-primary)' : 'var(--text-secondary)',
                fontWeight: '700',
                cursor: 'pointer',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                backdropFilter: 'blur(16px)',
                letterSpacing: '0.4px',
                fontSize: '0.95rem',
                boxShadow: activeTab === cat.id ? `0 10px 30px -4px ${cat.color}25, 0 0 1px ${cat.color}20` : 'none'
              }}
              onMouseEnter={(e) => {
                if (activeTab !== cat.id) {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                  e.currentTarget.style.color = 'var(--text-primary)';
                }
              }}
              onMouseLeave={(e) => {
                if (activeTab !== cat.id) {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
                  e.currentTarget.style.color = 'var(--text-secondary)';
                }
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Timeline Container */}
        <div style={{ position: 'relative', minHeight: '400px' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -35 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              style={{ display: 'flex', flexDirection: 'column', gap: '4rem', position: 'relative' }}
            >
              {/* Vertical Connector Line */}
              <div 
                className="experience-timeline-line"
                style={{ 
                  position: 'absolute', 
                  left: '27px', 
                  top: '15px', 
                  bottom: '15px', 
                  width: '3px', 
                  background: `linear-gradient(to bottom, ${activeColor}, ${activeColor}30, transparent)`, 
                  zIndex: 0 
                }}
              ></div>

              {content[activeTab].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.12, duration: 0.5, type: 'spring', stiffness: 90 }}
                  className="experience-item-container"
                  style={{ display: 'flex', gap: '2.5rem', position: 'relative', zIndex: 1 }}
                >
                  {/* Timeline Icon Badge */}
                  <div 
                    className="experience-timeline-icon"
                    style={{ 
                      width: '56px', 
                      height: '56px', 
                      borderRadius: '50%', 
                      background: 'var(--bg-color)', 
                      border: `3px solid ${activeColor}`, 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      flexShrink: 0,
                      boxShadow: `0 0 25px ${activeColor}40`,
                      zIndex: 2,
                      background: 'var(--bg-secondary)'
                    }}
                  >
                    {item.icon}
                  </div>

                  {/* Info Card */}
                  <motion.a 
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-card responsive-card"
                    whileHover={{ 
                      y: -10,
                      scale: 1.02,
                      borderColor: activeColor,
                      boxShadow: `0 25px 50px -12px ${activeColor}15, 0 0 20px 1px ${activeColor}10, 0 0 0 1px ${activeColor}20`
                    }}
                    style={{ 
                      flex: 1, 
                      padding: '2.8rem 2.5rem',
                      border: '1px solid var(--glass-border)',
                      background: 'linear-gradient(145deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)',
                      backdropFilter: 'blur(20px)',
                      WebkitBackdropFilter: 'blur(20px)',
                      borderRadius: '2.2rem',
                      transition: 'border-color 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1), transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                      cursor: 'pointer',
                      textDecoration: 'none',
                      display: 'block'
                    }}
                  >
                    {/* Glowing Backlight */}
                    <div style={{
                      position: 'absolute',
                      top: '-30px',
                      right: '-30px',
                      width: '120px',
                      height: '120px',
                      background: `radial-gradient(circle, ${activeColor}10 0%, transparent 70%)`,
                      borderRadius: '50%',
                      pointerEvents: 'none'
                    }}></div>

                    <div className="experience-header-container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1.2rem', marginBottom: '1.8rem', position: 'relative' }}>
                      <div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.8rem' }}>
                          <h3 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-primary)', fontFamily: 'var(--font-display)', letterSpacing: '-0.4px', margin: 0 }}>
                            {item.role}
                          </h3>
                          <span style={{ 
                            background: `${activeColor}15`, 
                            color: activeColor, 
                            fontSize: '0.76rem', 
                            fontWeight: '800', 
                            padding: '0.35rem 0.85rem', 
                            borderRadius: '2rem',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.4rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.5px',
                            border: `1px solid ${activeColor}20`
                          }}>
                            Verify <ExternalLink size={12} />
                          </span>
                        </div>
                        <div style={{ fontSize: '1.12rem', fontWeight: '600', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>
                          {item.organization}
                        </div>
                      </div>
                      
                      <div className="experience-header-right" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.4rem', fontSize: '0.94rem', color: 'var(--text-secondary)', minWidth: '150px' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: '700', color: 'var(--text-primary)' }}>
                          <Calendar size={15} color={activeColor} />
                          {item.duration}
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <MapPin size={15} />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    {/* Bullet Points */}
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem', paddingLeft: 0, margin: 0 }}>
                      {item.details.map((detail, dIdx) => (
                        <li key={dIdx} style={{ display: 'flex', gap: '0.8rem', alignItems: 'flex-start', color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '1.02rem', fontWeight: '400' }}>
                          <ChevronRight size={18} color={activeColor} style={{ flexShrink: 0, marginTop: '4px' }} />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.a>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default ExperienceHub;
