import Link from 'next/link';
import styles from './ContactCTA.module.css';

const ContactCTA = () => {
  return (
    <section className={styles.cta}>
      <div className={styles.background}>
        <div className={styles.pattern}></div>
      </div>
      <div className={styles.container}>
        <div className={styles.content}>
          <h2 className={styles.title}>Ready to Transform Your Business?</h2>
          <p className={styles.subtitle}>
            Let's discuss how MytecSys can help you achieve your technology goals. 
            Our experts are ready to create a tailored solution for your enterprise.
          </p>
          <div className={styles.buttons}>
            <Link href="/contact" className={styles.btnPrimary}>
              Schedule a Consultation
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
            <Link href="/services" className={styles.btnSecondary}>
              Explore Solutions
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
