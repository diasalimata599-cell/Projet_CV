import Image from 'next/image';
import styles from '../styles/ProjectCard.module.css';

export default function ProjectCard({ projet }) {
  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <Image src={projet.image} alt={projet.titre} width={420} height={240} style={{ objectFit: 'cover' }} />
      </div>
      <div className={styles.body}>
        <h3>{projet.titre}</h3>
        <p>{projet.description}</p>
        <a href="#" className={styles.cta}>Voir le projet</a>
      </div>
    </article>
  );
}