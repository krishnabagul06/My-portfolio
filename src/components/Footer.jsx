const Footer = () => {
  return (
    <footer style={{ background: 'var(--nav-bg)', borderTop: '1px solid var(--glass-border)', padding: '2rem 0', textAlign: 'center' }}>
      <div className="container">
        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', fontFamily: 'var(--font-display)', marginBottom: '1rem' }}>
          <span className="text-gradient">KB.</span>
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
          Designed and built by Krishna Bagul.
        </p>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          &copy; {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
