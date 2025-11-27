export interface Destino {
  id: string;
  nome: string;
  descricao: string;
  imagem: string;
}

export const destinos: Destino[] = [
  {
    id: "1",
    nome: "Fernando de Noronha",
    descricao: "Um dos arquipélagos mais lindos do Brasil, conhecido por suas praias paradisíacas.",
    imagem: "/noronha.webp",
  },
  {
    id: "2",
    nome: "Gramado - RS",
    descricao: "Cidade charmosa da serra gaúcha com clima europeu e ótimas experiências gastronômicas.",
    imagem: "/gramado.jpg",
  },
  {
    id: "3",
    nome: "Rio de Janeiro",
    descricao: "Um dos destinos mais famosos do mundo, com praias incríveis e vida urbana vibrante.",
    imagem: "/rio.jpg",
  },
  {
    id: "4",
    nome: "Bonito - MS",
    descricao: "Destino perfeito para ecoturismo, com águas cristalinas e natureza exuberante.",
    imagem: "/bonito.jpg",
  },
];