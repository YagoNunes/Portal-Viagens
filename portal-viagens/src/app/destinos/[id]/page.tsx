import { destinos } from "@/components/data/destinos";

export default function DestinoPage({ params }: { params: { id: string } }) {
  const destino = destinos.find(d => d.id === params.id);

  if (!destino) return <h1>Destino não encontrado 😢</h1>;

  return (
    <div>
      <h1>{destino.nome}</h1>
      <img src={destino.imagem} width={500} />
      <p>{destino.descricao}</p>
    </div>
  );
}
