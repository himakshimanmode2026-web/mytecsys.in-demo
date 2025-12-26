import Link from 'next/link';
import styles from './Hero.module.css';

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.background}>
        <div className={styles.gradient}></div>
        <div className={styles.pattern}></div>
      </div>
      
      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.badge}>Enterprise Technology Solutions</span>
          <h1 className={styles.title}>
            Empowering Businesses Through
            <span className={styles.highlight}> Intelligent Technology</span>
          </h1>
          <p className={styles.subtitle}>
            Transform your enterprise with cutting-edge IT solutions. From cloud infrastructure 
            to AI-powered systems, we deliver scalable technology that drives growth and innovation.
          </p>
          <div className={styles.buttons}>
            <Link href="/contact" className={`btn btn-primary ${styles.btnPrimary}`}>
              Start Your Transformation
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
            <Link href="/services" className={`btn btn-secondary ${styles.btnSecondary}`}>
              Explore Services
            </Link>
          </div>
          
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statNumber}>500+</span>
              <span className={styles.statLabel}>Projects Delivered</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>98%</span>
              <span className={styles.statLabel}>Client Satisfaction</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>15+</span>
              <span className={styles.statLabel}>Years Experience</span>
            </div>
          </div>
        </div>
        
        <div className={styles.visual}>
          <div className={styles.floatingCard}>
            <div className={styles.cardIcon}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                <path d="M2 17l10 5 10-5"/>
                <path d="M2 12l10 5 10-5"/>
              </svg>
            </div>
            <span>Cloud Solutions</span>
          </div>
          <div className={styles.floatingCard} style={{ animationDelay: '0.2s' }}>
            <div className={styles.cardIcon}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                <line x1="8" y1="21" x2="16" y2="21"/>
                <line x1="12" y1="17" x2="12" y2="21"/>
              </svg>
            </div>
            <span>Digital Transformation</span>
          </div>
          <div className={styles.floatingCard} style={{ animationDelay: '0.4s' }}>
            <div className={styles.cardIcon}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
            </div>
            <span>Cybersecurity</span>
          </div>
        </div>
      </div>
      
      <div className={styles.scrollIndicator}>
        <div className={styles.mouse}>
          <div className={styles.wheel}></div>
        </div>
        <span>Scroll to explore</span>
      </div>
    </section>
  );
};

export default Hero;
