import dynamic from 'next/dynamic';
import Link from 'next/link';
import styles from '../styles/Home.module.css';

// Carrega o Layout de forma preguiçosa (lazy)
const Layout = dynamic(() => import('../components/Layout'), { ssr: true });

export default function Home() {
  return (
    <Layout>
      <h2>Bem-vindo ao Portal de Viagens</h2>
      <p>Explore destinos incríveis pelo mundo.</p>
      <Link href="/destinos" prefetch={true}>Ver Destinos</Link>
    </Layout>
  );
}
// Reduz o JS inicial, melhora o TTI e mantém a renderização no servidor.