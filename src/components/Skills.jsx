import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPython, FaDatabase, FaGithub } from 'react-icons/fa';
import { SiCplusplus } from 'react-icons/si';
import { 
  BrainCircuit, GitMerge, Lightbulb, Bot, Network, 
  BarChart3, LineChart, Search, Layers, Table, 
  Eye, Server, Code2, Cloud, Database
} from 'lucide-react';

const Skills = () => {
  const [activeTab, setActiveTab] = useState("Data Science & AI");

  const skillCategories = [
    {
      id: "Programming Languages",
      title: "Languages",
      color: "#3b82f6",
      skills: [
        { name: "Python", icon: <FaPython size={32} color="#3776AB" /> },
        { name: "SQL", icon: <FaDatabase size={32} color="#4479A1" /> },
        { name: "C / C++", icon: <SiCplusplus size={32} color="#00599C" /> }
      ]
    },
    {
      id: "Data Science & AI",
      title: "Data Science & AI",
      color: "#8b5cf6",
      skills: [
        { name: "Data Science", icon: <BrainCircuit size={32} color="#8b5cf6" /> },
        { name: "Machine Learning", icon: <Bot size={32} color="#3b82f6" /> },
        { name: "Deep Learning", icon: <Network size={32} color="#ec4899" /> },
        { name: "Data Analysis", icon: <BarChart3 size={32} color="#10b981" /> },
        { name: "Data Visualization", icon: <LineChart size={32} color="#f43f5e" /> },
        { name: "EDA", icon: <Search size={32} color="#06b6d4" /> }
      ]
    },
    {
      id: "Libraries & Frameworks",
      title: "Libraries",
      color: "#f43f5e",
      skills: [
        { name: "NumPy", icon: <Layers size={32} color="#4dabf7" /> },
        { name: "Pandas", icon: <Table size={32} color="#150458" /> },
        { name: "Matplotlib", icon: <LineChart size={32} color="#11557c" /> },
        { name: "Seaborn", icon: <BarChart3 size={32} color="#4c72b0" /> },
        { name: "Scikit-learn", icon: <BrainCircuit size={32} color="#f1932d" /> },
        { name: "TensorFlow", icon: <Network size={32} color="#ff6f00" /> }, 
        { name: "OpenCV", icon: <Eye size={32} color="#5c3ee8" /> },
        { name: "Flask", icon: <Server size={32} color="#ffffff" /> }
      ]
    },
    {
      id: "Core Concepts",
      title: "Core Concepts",
      color: "#f97316",
      skills: [
        { name: "DSA", icon: <GitMerge size={32} color="#f97316" /> },
        { name: "Problem Solving", icon: <Lightbulb size={32} color="#eab308" /> }
      ]
    },
    {
      id: "Tools & Platforms",
      title: "Tools",
      color: "#10b981",
      skills: [
        { name: "VS Code", icon: <Code2 size={32} color="#007acc" /> },
        { name: "GitHub", icon: <FaGithub size={32} color="#ffffff" /> },
        { name: "Google Colab", icon: <Cloud size={32} color="#f9ab00" /> },
        { name: "MySQL", icon: <Database size={32} color="#00758f" /> }
      ]
    }
  ];

  const activeCategory = skillCategories.find(c => c.id === activeTab);

  return (
    <section id="skills" className="section" style={{ background: 'var(--bg-secondary)', position: 'relative' }}>
      <div className="container" style={{ maxWidth: '1000px' }}>
        <motion.div 
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '3rem' }}
        >
          <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>My <span className="text-gradient">Skills</span></h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '1rem', fontSize: '1.1rem' }}>Technologies and tools I work with.</p>
        </motion.div>

        {/* Interactive Tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem', marginBottom: '3rem' }}>
          {skillCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveTab(category.id)}
              style={{
                padding: '0.75rem 1.5rem',
                borderRadius: '2rem',
                border: '1px solid',
                borderColor: activeTab === category.id ? category.color : 'rgba(255,255,255,0.1)',
                background: activeTab === category.id ? `${category.color}20` : 'rgba(255,255,255,0.03)',
                color: activeTab === category.id ? 'var(--text-primary)' : 'var(--text-secondary)',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                backdropFilter: 'blur(10px)'
              }}
              onMouseEnter={(e) => {
                if (activeTab !== category.id) {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)';
                  e.currentTarget.style.color = 'var(--text-primary)';
                }
              }}
              onMouseLeave={(e) => {
                if (activeTab !== category.id) {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                  e.currentTarget.style.color = 'var(--text-secondary)';
                }
              }}
            >
              {category.title}
            </button>
          ))}
        </div>

        {/* Skill Tiles Container */}
        <div style={{ position: 'relative', minHeight: '350px' }}>
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', 
                gap: '1.5rem',
                justifyContent: 'center'
              }}
            >
              {activeCategory.skills.map((skill, sIdx) => (
                <motion.div 
                  key={sIdx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 100, delay: sIdx * 0.05 }}
                  whileHover={{ scale: 1.08, y: -5, boxShadow: `0 10px 25px ${activeCategory.color}40`, borderColor: activeCategory.color }}
                  style={{ 
                    display: 'flex', 
                    flexDirection: 'column',
                    alignItems: 'center', 
                    justifyContent: 'center',
                    gap: '1rem', 
                    padding: '1.5rem 1rem', 
                    background: 'rgba(0,0,0,0.3)', 
                    borderRadius: '1.5rem', 
                    border: '1px solid rgba(255,255,255,0.05)',
                    transition: 'all 0.3s ease',
                    cursor: 'default',
                    textAlign: 'center',
                    aspectRatio: '1/1'
                  }}
                >
                  <div style={{ 
                    padding: '1rem', 
                    background: 'rgba(255,255,255,0.02)', 
                    borderRadius: '1rem', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    marginBottom: '0.5rem'
                  }}>
                    {skill.icon}
                  </div>
                  <span style={{ fontWeight: '600', fontSize: '0.9rem', color: 'var(--text-primary)' }}>{skill.name}</span>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};

export default Skills;
