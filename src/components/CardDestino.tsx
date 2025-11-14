import Image from 'next/image';
import Link from 'next/link';
import styles from '../styles/CardDestino.module.css';
import { Destino } from '../data/destinos';

export default function CardDestino({ destino }: { destino: Destino }) {
  return (
    <div className={styles.card}>
      <Image
        src={destino.imagem}
        alt={destino.nome}
        className={styles.image}
        width={400}
        height={250}
        loading="lazy"
        quality={80}
        sizes="(max-width: 768px) 100vw, 400px"
      />
      <h3>{destino.nome}</h3>
      <Link href={`/destinos/${destino.id}`}>Ver mais</Link>
    </div>
  );
}
// Usa carregamento preguiçoso para imagens, otimizando desempenho e experiência do usuário.