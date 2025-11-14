export interface Destino {
  id: string;
  nome: string;
  imagem: string;
  descricao: string;
}

export const destinos: Destino[] = [
  {
    id: '1',
    nome: 'Rio de Janeiro',
    imagem: '/rio.jpg',
    descricao: 'Cidade maravilhosa, famosa pelo Cristo Redentor e praias como Copacabana e Ipanema.'
  },
  {
    id: '2',
    nome: 'Paris',
    imagem: '/paris.jpg',
    descricao: 'Capital da França, conhecida pela Torre Eiffel, museus e gastronomia.'
  },
  {
    id: '3',
    nome: 'Tóquio',
    imagem: '/toquio.jpg',
    descricao: 'Metrópole vibrante, mistura de tradição e modernidade, templos e tecnologia.'
  },
  {
    id: '4',
    nome: 'Roma',
    imagem: '/roma.jpg',
    descricao: 'Cidade histórica com o Coliseu, Fórum Romano e deliciosa culinária italiana.'
  }
];
