import ProjectCard from '@/components/ProjectCard';
import { projects } from '@/data/projects';
import styles from './page.module.css';

export const metadata = {
  title: 'Projects | Portfolio',
  description: 'Browse my featured projects and work',
};

export default function Projects() {
  return (
    <section className={styles.projects}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>PROJECTS</h1>
          <p className={styles.subtitle}>Selected work and experiments</p>
        </header>
        <div className={styles.grid}>
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              tags={project.tags}
              link={project.link}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
