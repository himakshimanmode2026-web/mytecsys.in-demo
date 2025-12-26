import type { Metadata } from 'next';
import styles from './about.module.css';

export const metadata: Metadata = {
  title: 'About Us - MytecSys | Technology Partner for Modern Enterprises',
  description: 'Learn about MytecSys, a leading technology solutions provider with 15+ years of experience in digital transformation, cloud solutions, and enterprise IT services.',
};

const leadership = [
  {
    name: 'Rajesh Kumar',
    role: 'Chief Executive Officer',
    bio: 'Over 20 years of experience leading technology organizations through digital transformation initiatives.'
  },
  {
    name: 'Priya Sharma',
    role: 'Chief Technology Officer',
    bio: 'Expert in cloud architecture and emerging technologies with a passion for innovation and excellence.'
  },
  {
    name: 'Amit Patel',
    role: 'VP of Engineering',
    bio: 'Seasoned engineering leader with expertise in building scalable enterprise software solutions.'
  },
  {
    name: 'Neha Gupta',
    role: 'VP of Client Success',
    bio: 'Dedicated to ensuring client satisfaction and building long-term strategic partnerships.'
  }
];

const values = [
  {
    title: 'Innovation',
    description: 'We embrace cutting-edge technologies and creative problem-solving to deliver transformative solutions.'
  },
  {
    title: 'Integrity',
    description: 'We operate with transparency, honesty, and ethical standards in every interaction and engagement.'
  },
  {
    title: 'Excellence',
    description: 'We strive for the highest quality in every project, ensuring exceptional outcomes for our clients.'
  },
  {
    title: 'Collaboration',
    description: 'We believe in the power of partnership, working closely with clients to achieve shared success.'
  }
];

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <span className={styles.label}>About MytecSys</span>
          <h1 className={styles.title}>
            Technology Partner for the <span className={styles.highlight}>Modern Enterprise</span>
          </h1>
          <p className={styles.subtitle}>
            For over 15 years, we've been helping businesses transform through technology, 
            delivering innovative solutions that drive growth and competitive advantage.
          </p>
        </div>
      </section>

      <section className={styles.story}>
        <div className={styles.container}>
          <div className={styles.storyGrid}>
            <div className={styles.storyContent}>
              <h2>Our Story</h2>
              <p>
                Founded in 2008, MytecSys began with a simple mission: to make enterprise-grade 
                technology accessible to businesses of all sizes. What started as a small team 
                of passionate technologists has grown into a global technology solutions provider 
                serving clients across multiple continents.
              </p>
              <p>
                Today, we combine deep technical expertise with strategic business insight to 
                help organizations navigate digital transformation, modernize their infrastructure, 
                and build innovative solutions that create lasting value.
              </p>
            </div>
            <div className={styles.storyStats}>
              <div className={styles.statCard}>
                <span className={styles.statNumber}>15+</span>
                <span className={styles.statLabel}>Years of Excellence</span>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statNumber}>500+</span>
                <span className={styles.statLabel}>Projects Completed</span>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statNumber}>50+</span>
                <span className={styles.statLabel}>Global Clients</span>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statNumber}>150+</span>
                <span className={styles.statLabel}>Team Members</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.mission}>
        <div className={styles.container}>
          <div className={styles.missionGrid}>
            <div className={styles.missionCard}>
              <h3>Our Mission</h3>
              <p>
                To empower organizations with intelligent technology solutions that accelerate 
                digital transformation, enhance operational efficiency, and create sustainable 
                competitive advantages in an increasingly connected world.
              </p>
            </div>
            <div className={styles.missionCard}>
              <h3>Our Vision</h3>
              <p>
                To be the most trusted technology partner for enterprises worldwide, recognized 
                for our innovation, reliability, and unwavering commitment to client success 
                in driving meaningful business outcomes.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.values}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Our Core Values</h2>
          <div className={styles.valuesGrid}>
            {values.map((value, index) => (
              <div key={index} className={styles.valueCard}>
                <span className={styles.valueNumber}>{String(index + 1).padStart(2, '0')}</span>
                <h4>{value.title}</h4>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.leadership}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Leadership Team</h2>
          <p className={styles.sectionSubtitle}>
            Meet the experienced leaders driving our vision and ensuring excellence in every engagement.
          </p>
          <div className={styles.leadershipGrid}>
            {leadership.map((leader, index) => (
              <div key={index} className={styles.leaderCard}>
                <div className={styles.leaderAvatar}>
                  {leader.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h4>{leader.name}</h4>
                <span className={styles.leaderRole}>{leader.role}</span>
                <p>{leader.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
