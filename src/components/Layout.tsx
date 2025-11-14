import Link from 'next/link';
import styles from '../styles/Layout.module.css';
import { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>Portal de Viagens</h1>
        <nav>
          <ul>
            <li><Link href="/">Início</Link></li>
            <li><Link href="/destinos">Destinos</Link></li>
          </ul>
        </nav>
      </header>

      <main className={styles.main}>{children}</main>

      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} Portal de Viagens</p>
      </footer>
    </div>
  );
}
