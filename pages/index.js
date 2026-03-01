import Head from 'next/head';
import Image from 'next/image';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import styles from './styles/Navbar.module.css';
export default function Home() {
  return (
    <>
      <Head>
        <title>Mon Portfolio</title>
        <meta name="description" content="Portfolio personnel - compétences, projets, contact" />
      </Head>

      <Navbar />

      <main className={styles.homeContainer}>
        <div className={styles.hero}>
          <div className={styles.profileWrap}>
            <Image src="/profile.jpg" alt="Photo de profil" width={180} height={180} className={styles.profile} />
          </div>

          <div className={styles.intro}>
            <h1>Salut, je suis <span>Salimata</span></h1>
            <p>Développeuse web — je crée des interfaces modernes avec React et Next.js.</p>
            <p className={styles.small}>Compétences : React, Next.js, JavaScript, HTML, CSS, UI/UX</p>
          </div>
        </div>

        <section className={styles.cta}>
          <h2>Projets récents</h2>
          <p>Découvre mes projets et études de cas.</p>
        </section>
      </main>

      <Footer />
    </>
  );
}