// Capas dos bônus do Completo já enviadas ao projeto.
// Os caminhos apontam para os arquivos públicos em /uploads.
// Descrições extraídas das imagens anexadas (Bônus 1, 3, 4 e 5).

export type BonusAsset = {
  id: number;
  src: string;
  alt: string;
  badge: string;
  title: string;
  subtitle: string;
  spineColor: string;
  pageBg: string;
};

export const bonusAssets: BonusAsset[] = [
  {
    id: 1,
    src: '/uploads/mxnpz95b-0.jpg',
    alt: 'Mockup de livro teal Kit Plano B, Bônus 1',
    badge: 'BÔNUS 1',
    title: 'Kit Plano B',
    subtitle: '10 guias visuais de adaptação',
    spineColor: '#2A9D8F',
    pageBg: '#EAF6F2',
  },
  {
    id: 2,
    src: '/uploads/mxnvohxl-0.jpg',
    alt: 'Mockup de livro laranja Kit Planejamento de Sessões TOD, Bônus 2',
    badge: 'BÔNUS 2',
    title: 'Kit Planejamento de Sessões TOD',
    subtitle: '5 modelos flexíveis de planejamento',
    spineColor: '#F08A3C',
    pageBg: '#FCEBD9',
  },
  {
    id: 3,
    src: '/uploads/mxnpz95c-2.jpg',
    alt: 'Mockup de livro bordô Mapa das Pequenas Conquistas, Bônus 3',
    badge: 'BÔNUS 3',
    title: 'Mapa das Pequenas Conquistas',
    subtitle: '5 fichas de acompanhamento',
    spineColor: '#8B2635',
    pageBg: '#FBF1E6',
  },
  {
    id: 4,
    src: '/uploads/mxnpwl07-0.jpg',
    alt: 'Mockup de livro roxo Kit Devolutivas TOD, Bônus 4',
    badge: 'BÔNUS 4',
    title: 'Kit Devolutivas TOD',
    subtitle: '3 roteiros para organizar conversas',
    spineColor: '#5E2A7A',
    pageBg: '#F9F0F8',
  },
  {
    id: 5,
    src: '/uploads/mxnpwl07-1.jpg',
    alt: 'Mockup de livro verde Kit Da Sessão para Casa, Bônus 5',
    badge: 'BÔNUS 5',
    title: 'Kit Da Sessão para Casa',
    subtitle: '5 materiais visuais para a família',
    spineColor: '#1F5C3A',
    pageBg: '#F7F3E3',
  },
  {
    id: 6,
    src: '/uploads/mxrwa0vd-0.jpg',
    alt: 'Mockup do Jogo Digital Desafio Freio Rápido em tablet, Bônus 6',
    badge: 'BÔNUS 6',
    title: 'Desafio Freio Rápido',
    subtitle: 'Jogo Digital Interativo',
    spineColor: '#1F3A56',
    pageBg: '#F5E9D6',
  },
];

export const getBonusAsset = (id: number): BonusAsset | undefined =>
  bonusAssets.find((asset) => asset.id === id);
