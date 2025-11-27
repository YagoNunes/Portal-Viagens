import styles from "./page.module.css";

export default function HomePage() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>🌎 Portal de Viagens</h1>
      <p className={styles.subtitle}>
        Explore destinos incríveis e descubra lugares inesquecíveis.
      </p>

      <a href="/destinos" className={styles.button}>
        ➡ Ver destinos
      </a>
    </div>
  );
}
