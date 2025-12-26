import type { Metadata } from 'next';
import styles from './industries.module.css';

export const metadata: Metadata = {
  title: 'Industries We Serve - MytecSys | Sector-Specific IT Solutions',
  description: 'MytecSys delivers tailored technology solutions for financial services, healthcare, retail, manufacturing, and more industries.',
};

const industries = [
  {
    title: 'Financial Services',
    description: 'Secure, compliant technology solutions for banking, insurance, fintech, and investment firms navigating digital transformation.',
    challenges: [
      'Regulatory compliance (SOC 2, PCI-DSS)',
      'Legacy system modernization',
      'Real-time transaction processing',
      'Fraud detection and prevention'
    ],
    solutions: [
      'Core banking transformation',
      'Payment processing systems',
      'Risk management platforms',
      'Blockchain implementations'
    ]
  },
  {
    title: 'Healthcare & Life Sciences',
    description: 'HIPAA-compliant systems for patient care, medical records management, clinical research, and healthcare analytics.',
    challenges: [
      'Patient data security and privacy',
      'Interoperability between systems',
      'Remote care delivery',
      'Clinical workflow optimization'
    ],
    solutions: [
      'Electronic health records (EHR)',
      'Telemedicine platforms',
      'Healthcare analytics',
      'Medical device integration'
    ]
  },
  {
    title: 'Retail & E-Commerce',
    description: 'Omnichannel solutions that enhance customer experience, optimize operations, and drive revenue growth in competitive markets.',
    challenges: [
      'Customer experience personalization',
      'Inventory management',
      'Supply chain visibility',
      'Multi-channel integration'
    ],
    solutions: [
      'E-commerce platforms',
      'Point-of-sale systems',
      'Customer data platforms',
      'Demand forecasting'
    ]
  },
  {
    title: 'Manufacturing',
    description: 'Industry 4.0 solutions that connect operations, optimize production, and enable data-driven decision making.',
    challenges: [
      'Production efficiency',
      'Quality control automation',
      'Supply chain disruptions',
      'Equipment maintenance'
    ],
    solutions: [
      'IoT and sensor integration',
      'Predictive maintenance',
      'Manufacturing execution systems',
      'Digital twin technology'
    ]
  },
  {
    title: 'Media & Entertainment',
    description: 'Scalable platforms for content creation, delivery, streaming services, and digital media asset management.',
    challenges: [
      'Content delivery at scale',
      'Rights management',
      'Audience engagement',
      'Monetization strategies'
    ],
    solutions: [
      'Streaming infrastructure',
      'Content management systems',
      'Digital asset management',
      'Recommendation engines'
    ]
  },
  {
    title: 'Logistics & Transportation',
    description: 'Intelligent tracking, optimization, and automation solutions for modern supply chains and logistics operations.',
    challenges: [
      'Real-time visibility',
      'Route optimization',
      'Fleet management',
      'Last-mile delivery'
    ],
    solutions: [
      'Transportation management systems',
      'Warehouse automation',
      'GPS tracking platforms',
      'Delivery optimization'
    ]
  }
];

export default function IndustriesPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <span className={styles.label}>Industries We Serve</span>
          <h1 className={styles.title}>
            Tailored Solutions for <span className={styles.highlight}>Every Sector</span>
          </h1>
          <p className={styles.subtitle}>
            Deep domain expertise across diverse industries enables us to deliver 
            solutions that address sector-specific challenges and opportunities.
          </p>
        </div>
      </section>

      <section className={styles.industries}>
        <div className={styles.container}>
          {industries.map((industry, index) => (
            <div key={index} className={styles.industryBlock}>
              <div className={styles.industryHeader}>
                <span className={styles.industryNumber}>{String(index + 1).padStart(2, '0')}</span>
                <h2 className={styles.industryTitle}>{industry.title}</h2>
                <p className={styles.industryDescription}>{industry.description}</p>
              </div>
              <div className={styles.industryDetails}>
                <div className={styles.detailCard}>
                  <h4>Key Challenges</h4>
                  <ul>
                    {industry.challenges.map((challenge, idx) => (
                      <li key={idx}>{challenge}</li>
                    ))}
                  </ul>
                </div>
                <div className={styles.detailCard}>
                  <h4>Our Solutions</h4>
                  <ul>
                    {industry.solutions.map((solution, idx) => (
                      <li key={idx}>{solution}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
