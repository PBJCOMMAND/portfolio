import styles from './About.module.css';

export default function About() {
  return (
    <section className={styles.about}>
      <div className={styles.container}>
        <h2 className={styles.heading}>ABOUT</h2>
        <div className={styles.content}>
          <p>
            I&apos;m a developer passionate about creating clean, functional,
            and visually striking digital experiences. I believe in the power
            of simplicity and attention to detail.
          </p>
          <p>
            When I&apos;m not coding, you can find me exploring new technologies,
            contributing to open source, or perfecting my craft.
          </p>
        </div>
      </div>
    </section>
  );
}
