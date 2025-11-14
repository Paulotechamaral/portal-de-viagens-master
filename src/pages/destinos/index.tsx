import { useState } from "react";
import Layout from "../../components/Layout";
import CardDestino from "../../components/CardDestino";
import { destinos } from "../../data/destinos";
import styles from "../../styles/Destinos.module.css";

export default function DestinosPage() {
  const [busca, setBusca] = useState("");

  const destinosFiltrados = destinos.filter(destino =>
    destino.nome.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <Layout>
      <h2>Destinos Turísticos</h2>

      {/* Campo de busca */}
      <input
        type="text"
        placeholder="Pesquisar destino..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        className={styles.inputBusca}
      />

      {/* Lista filtrada */}
      <div className={styles.grid}>
        {destinosFiltrados.map((destino) => (
          <CardDestino key={destino.id} destino={destino} />
        ))}
      </div>

      {/* Caso não encontre nada */}
      {destinosFiltrados.length === 0 && <p>Nenhum destino encontrado.</p>}
    </Layout>
  );
}
