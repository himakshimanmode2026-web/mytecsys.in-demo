import type { Metadata } from 'next';
import styles from './services.module.css';

export const metadata: Metadata = {
  title: 'Our Services - MytecSys | Enterprise IT Solutions',
  description: 'Comprehensive IT services including cloud solutions, software development, cybersecurity, DevOps, and data analytics for enterprise digital transformation.',
};

const services = [
  {
    id: 'cloud',
    title: 'Cloud Solutions',
    description: 'Transform your infrastructure with enterprise-grade cloud solutions designed for scalability, security, and performance.',
    features: [
      'Cloud Architecture & Strategy',
      'Migration & Modernization',
      'Multi-Cloud Management',
      'Cost Optimization',
      'Cloud Security & Compliance',
      'Disaster Recovery Solutions'
    ]
  },
  {
    id: 'software',
    title: 'Software Development',
    description: 'Custom enterprise applications built with modern technologies and agile methodologies to solve your unique business challenges.',
    features: [
      'Custom Web Applications',
      'Mobile App Development',
      'Enterprise Software Solutions',
      'API Development & Integration',
      'Legacy System Modernization',
      'Quality Assurance & Testing'
    ]
  },
  {
    id: 'security',
    title: 'Cybersecurity',
    description: 'Comprehensive security solutions to protect your digital assets, ensure compliance, and maintain business continuity.',
    features: [
      'Security Assessment & Audits',
      'Threat Detection & Response',
      'Compliance Management',
      'Identity & Access Management',
      'Security Operations Center',
      'Incident Response Planning'
    ]
  },
  {
    id: 'consulting',
    title: 'IT Consulting',
    description: 'Strategic technology advisory services that align IT investments with business objectives to drive digital transformation.',
    features: [
      'Digital Transformation Strategy',
      'Technology Assessment',
      'IT Roadmap Development',
      'Vendor Selection & Management',
      'Process Optimization',
      'Change Management'
    ]
  },
  {
    id: 'devops',
    title: 'DevOps & Automation',
    description: 'Streamline development workflows and accelerate delivery with modern DevOps practices and intelligent automation.',
    features: [
      'CI/CD Pipeline Implementation',
      'Infrastructure as Code',
      'Container Orchestration',
      'Monitoring & Observability',
      'Site Reliability Engineering',
      'Process Automation'
    ]
  },
  {
    id: 'data',
    title: 'Data & Analytics',
    description: 'Transform raw data into actionable insights with advanced analytics, business intelligence, and machine learning solutions.',
    features: [
      'Data Strategy & Governance',
      'Data Warehousing & ETL',
      'Business Intelligence',
      'Predictive Analytics',
      'Machine Learning Integration',
      'Real-time Analytics'
    ]
  }
];

export default function ServicesPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <span className={styles.label}>Our Services</span>
          <h1 className={styles.title}>
            Comprehensive IT Solutions for <span className={styles.highlight}>Modern Enterprises</span>
          </h1>
          <p className={styles.subtitle}>
            From cloud infrastructure to cybersecurity, we deliver end-to-end technology 
            services that accelerate your digital transformation journey.
          </p>
        </div>
      </section>

      <section className={styles.services}>
        <div className={styles.container}>
          {services.map((service, index) => (
            <div key={service.id} id={service.id} className={styles.serviceBlock}>
              <div className={styles.serviceContent}>
                <span className={styles.serviceNumber}>{String(index + 1).padStart(2, '0')}</span>
                <h2 className={styles.serviceTitle}>{service.title}</h2>
                <p className={styles.serviceDescription}>{service.description}</p>
              </div>
              <div className={styles.serviceFeatures}>
                <h4>What We Offer</h4>
                <ul>
                  {service.features.map((feature, idx) => (
                    <li key={idx}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
