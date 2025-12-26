import styles from './About.module.css';

const About = () => {
  const values = [
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"/>
          <path d="M12 6v6l4 2"/>
        </svg>
      ),
      title: 'Agility',
      description: 'Rapid adaptation to evolving technology landscapes and business requirements.'
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2L2 7l10 5 10-5-10-5z"/>
          <path d="M2 17l10 5 10-5"/>
          <path d="M2 12l10 5 10-5"/>
        </svg>
      ),
      title: 'Innovation',
      description: 'Pioneering solutions that leverage cutting-edge technologies and methodologies.'
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
      ),
      title: 'Partnership',
      description: 'Building lasting relationships through transparent communication and shared success.'
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
          <polyline points="22 4 12 14.01 9 11.01"/>
        </svg>
      ),
      title: 'Excellence',
      description: 'Unwavering commitment to quality and precision in every solution we deliver.'
    }
  ];

  return (
    <section className={styles.about} id="about">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.label}>Who We Are</span>
          <h2 className={styles.title}>
            Technology Partner for the <span className={styles.highlight}>Modern Enterprise</span>
          </h2>
          <p className={styles.description}>
            MytecSys is a leading technology solutions provider dedicated to transforming businesses 
            through innovative IT services. With over 15 years of industry experience, we combine 
            deep technical expertise with strategic insight to deliver solutions that drive measurable results.
          </p>
        </div>

        <div className={styles.content}>
          <div className={styles.story}>
            <h3>Our Mission</h3>
            <p>
              To empower organizations with intelligent technology solutions that accelerate 
              digital transformation, enhance operational efficiency, and create sustainable 
              competitive advantages in an increasingly connected world.
            </p>
            <h3>Our Vision</h3>
            <p>
              To be the most trusted technology partner for enterprises worldwide, recognized 
              for our innovation, reliability, and unwavering commitment to client success.
            </p>
          </div>

          <div className={styles.values}>
            {values.map((value, index) => (
              <div key={index} className={styles.valueCard}>
                <div className={styles.valueIcon}>{value.icon}</div>
                <h4>{value.title}</h4>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
