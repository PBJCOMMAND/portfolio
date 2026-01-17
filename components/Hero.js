import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <h1 className={styles.title}>
          CREATIVE<br />
          <span className={styles.highlight}>DEVELOPER</span>
        </h1>
        <p className={styles.tagline}>
          Building digital experiences with clean code and bold design.
        </p>
      </div>
    </section>
  );
}
