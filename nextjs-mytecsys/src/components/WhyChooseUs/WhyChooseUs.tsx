import styles from './WhyChooseUs.module.css';

const WhyChooseUs = () => {
  const reasons = [
    {
      number: '01',
      title: 'Proven Track Record',
      description: 'Over 500 successful projects delivered across diverse industries with a 98% client satisfaction rate.'
    },
    {
      number: '02',
      title: 'Expert Team',
      description: 'Certified professionals with deep expertise in cutting-edge technologies and industry best practices.'
    },
    {
      number: '03',
      title: 'End-to-End Solutions',
      description: 'Comprehensive services from strategy and design to implementation, deployment, and ongoing support.'
    },
    {
      number: '04',
      title: 'Agile Methodology',
      description: 'Flexible, iterative approach ensuring rapid delivery and continuous improvement based on feedback.'
    },
    {
      number: '05',
      title: '24/7 Support',
      description: 'Round-the-clock technical support and monitoring to ensure your systems run smoothly always.'
    }
  ];

  return (
    <section className={styles.whyUs}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.header}>
            <span className={styles.label}>Why Choose Us</span>
            <h2 className={styles.title}>
              The MytecSys <span className={styles.highlight}>Advantage</span>
            </h2>
            <p className={styles.subtitle}>
              Partner with a technology leader committed to your success. Here's what sets us apart 
              from the rest and makes us the trusted choice for enterprises worldwide.
            </p>
          </div>

          <div className={styles.reasons}>
            {reasons.map((reason, index) => (
              <div key={index} className={styles.reasonCard}>
                <span className={styles.reasonNumber}>{reason.number}</span>
                <div className={styles.reasonContent}>
                  <h3>{reason.title}</h3>
                  <p>{reason.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.visualInner}>
            <div className={styles.ring}></div>
            <div className={styles.ring}></div>
            <div className={styles.ring}></div>
            <div className={styles.centerIcon}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
