import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProjectCard from '../components/ProjectCard';

export default function Projects({ projets }) {
  // projets vient de getServerSideProps (exemple)
  return (
    <>
      <Head>
        <title>Projets — Mon Portfolio</title>
      </Head>

      <Navbar />

      <main style={{ padding: '2rem', maxWidth: 1100, margin: '0 auto' }}>
        <h1>Mes projets</h1>
        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
          {projets.map((p, i) => (
            <ProjectCard key={i} projet={p} />
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
}

// Exemple de rendu côté serveur (getServerSideProps)
export async function getServerSideProps() {
  // Ici on pourrait appeler une API ou une base de données
  const projets = [
    {
      titre: 'E-commerce App',
      image: '/projet1.png',
      description: 'Application e-commerce complète avec panier et paiement (exemple).',
    },
    {
      titre: 'Portfolio 3D',
      image: '/projet2.png',
      description: "Portfolio interactif avec animations WebGL (exemple).",
    },
  ];

  return { props: { projets } };
}