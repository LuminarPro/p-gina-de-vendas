// Capas dos bônus do Completo já enviadas ao projeto.
// Os caminhos apontam para os arquivos públicos em /uploads.
// Descrições extraídas das imagens anexadas (Bônus 4 e Bônus 5).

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
];

export const getBonusAsset = (id: number): BonusAsset | undefined =>
  bonusAssets.find((asset) => asset.id === id);
