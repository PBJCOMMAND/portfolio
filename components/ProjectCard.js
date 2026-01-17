import styles from './ProjectCard.module.css';

export default function ProjectCard({ title, description, tags, link }) {
  return (
    <a href={link} className={styles.card}>
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        <div className={styles.tags}>
          {tags.map((tag) => (
            <span key={tag} className={styles.tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className={styles.arrow}>→</div>
    </a>
  );
}
