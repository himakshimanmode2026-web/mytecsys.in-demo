import styles from './Industries.module.css';

const Industries = () => {
  const industries = [
    {
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
        </svg>
      ),
      title: 'Financial Services',
      description: 'Secure, compliant technology solutions for banking, insurance, and investment firms.'
    },
    {
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
        </svg>
      ),
      title: 'Healthcare',
      description: 'HIPAA-compliant systems for patient care, medical records, and healthcare analytics.'
    },
    {
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
        </svg>
      ),
      title: 'Retail & E-Commerce',
      description: 'Omnichannel solutions that enhance customer experience and drive revenue growth.'
    },
    {
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="10"/>
          <polygon points="10 8 16 12 10 16 10 8"/>
        </svg>
      ),
      title: 'Media & Entertainment',
      description: 'Scalable platforms for content delivery, streaming, and digital media management.'
    },
    {
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
          <circle cx="12" cy="10" r="3"/>
        </svg>
      ),
      title: 'Logistics & Supply Chain',
      description: 'Intelligent tracking, optimization, and automation for modern supply chains.'
    },
    {
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
        </svg>
      ),
      title: 'Education',
      description: 'Digital learning platforms and administrative systems for educational institutions.'
    }
  ];

  return (
    <section className={styles.industries} id="industries">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.label}>Industries We Serve</span>
          <h2 className={styles.title}>
            Tailored Solutions for <span className={styles.highlight}>Every Sector</span>
          </h2>
          <p className={styles.subtitle}>
            Deep domain expertise across diverse industries enables us to deliver 
            solutions that address sector-specific challenges and opportunities.
          </p>
        </div>

        <div className={styles.grid}>
          {industries.map((industry, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.cardIcon}>{industry.icon}</div>
              <h3 className={styles.cardTitle}>{industry.title}</h3>
              <p className={styles.cardDescription}>{industry.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;
