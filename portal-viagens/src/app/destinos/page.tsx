import CardDestino from "@/components/CardDestino/CardDestino";
import { destinos } from "@/components/data/destinos";
import styles from "./DestinosPages.module.css"

export default function DestinosPage() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Destinos Disponíveis</h1>

      <div className={styles.grid}>
        {destinos.map((destino) => (
          <CardDestino key={destino.id} destino={destino} />
        ))}
      </div>
    </div>
  );
}
