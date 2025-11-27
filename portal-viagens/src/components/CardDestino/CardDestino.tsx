import Link from "next/link";
import styles from "./CardDestino.module.css";
import { Destino } from "@/components/data/destinos";

interface Props {
  destino: Destino;
}

export default function CardDestino({ destino }: Props) {
  return (
    <div className={styles.card}>
  <img className={styles.image} src={destino.imagem} alt={destino.nome} />
  <h3 className={styles.title}>{destino.nome}</h3>

  <Link className={styles.button} href={`/destinos/${destino.id}`}>
    Ver detalhes
  </Link>
</div>
  );
}
