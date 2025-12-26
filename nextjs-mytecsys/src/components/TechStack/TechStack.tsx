import styles from './TechStack.module.css';

const TechStack = () => {
  const technologies = [
    { name: 'AWS', category: 'Cloud' },
    { name: 'Azure', category: 'Cloud' },
    { name: 'Google Cloud', category: 'Cloud' },
    { name: 'React', category: 'Frontend' },
    { name: 'Angular', category: 'Frontend' },
    { name: 'Vue.js', category: 'Frontend' },
    { name: 'Node.js', category: 'Backend' },
    { name: 'Python', category: 'Backend' },
    { name: 'Java', category: 'Backend' },
    { name: '.NET', category: 'Backend' },
    { name: 'Docker', category: 'DevOps' },
    { name: 'Kubernetes', category: 'DevOps' },
    { name: 'Terraform', category: 'DevOps' },
    { name: 'MongoDB', category: 'Database' },
    { name: 'PostgreSQL', category: 'Database' },
    { name: 'Redis', category: 'Database' }
  ];

  return (
    <section className={styles.techStack}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.label}>Technology Stack</span>
          <h2 className={styles.title}>
            Powered by <span className={styles.highlight}>Leading Technologies</span>
          </h2>
          <p className={styles.subtitle}>
            We leverage the most advanced and reliable technologies to build 
            scalable, secure, and high-performance solutions.
          </p>
        </div>

        <div className={styles.grid}>
          {technologies.map((tech, index) => (
            <div key={index} className={styles.techCard}>
              <div className={styles.techIcon}>
                {tech.name.charAt(0)}
              </div>
              <span className={styles.techName}>{tech.name}</span>
              <span className={styles.techCategory}>{tech.category}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
