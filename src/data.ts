// Todo o conteúdo do site fica aqui: para atualizar números ou textos, edite só este arquivo.

export const contact = {
  email: 'jabarulas.contact@gmail.com',
  handle: '@patojoga_ofc',
  links: [
    { name: 'TikTok', url: 'https://www.tiktok.com/@patojoga_ofc' },
    { name: 'Instagram', url: 'https://www.instagram.com/patojoga_ofc/' },
    { name: 'YouTube', url: 'https://www.youtube.com/@PatoJoga_ofc' },
  ],
};

export type CountStat = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix: string;
  label: string;
  note: string;
};

export const headline: CountStat[] = [
  { value: 379, suffix: ' mil', label: 'seguidores somados', note: 'TikTok, Instagram e YouTube' },
  { value: 11.5, decimals: 1, suffix: ' mi', label: 'visualizações no TikTok', note: 'nos últimos 12 meses' },
  { value: 3.9, decimals: 1, suffix: ' mi', label: 'curtidas no TikTok', note: 'total do perfil' },
  { value: 8.2, decimals: 1, suffix: '%', label: 'de engajamento', note: 'TikTok, últimos 12 meses' },
];

export const about = {
  text:
    'Parceiro oficial da Riot Games, faz conteúdo de VALORANT: jogadas, clipes engraçados e memes que viralizam no Para Você. Também é streamer da STG Jundiaí e-Sports e fala com um público jovem e 97% brasileiro.',
  chips: ['97% Brasil', '75%+ entre 18 e 34 anos', 'Streamer da STG Jundiaí', 'VALORANT'],
};

export type Bar = { label: string; value: number; display: string };

export type Platform = {
  id: 'tiktok' | 'instagram' | 'youtube';
  name: string;
  url: string;
  followers: string;
  followersLabel: string;
  period: string;
  metrics: { value: string; label: string }[];
  highlights: { value: string; label: string }[];
  bars: { title: string; items: Bar[] }[];
  facts: { title: string; value: string; note: string }[];
  videos?: { title: string; views: string }[];
};

export const platforms: Platform[] = [
  {
    id: 'tiktok',
    name: 'TikTok',
    url: 'https://www.tiktok.com/@patojoga_ofc',
    followers: '346 mil',
    followersLabel: 'seguidores · 3,9 mi curtidas',
    period: 'De 24/10/2025 a 23/10/2026',
    metrics: [
      { value: '11,5 mi', label: 'visualizações' },
      { value: '876,9 mil', label: 'curtidas' },
      { value: '62,7 mil', label: 'compartilhamentos' },
      { value: '281,7 mil', label: 'visitas ao perfil' },
      { value: '5,7 mil', label: 'comentários' },
      { value: '+60,3 mil', label: 'novos seguidores' },
    ],
    highlights: [
      { value: '8,2%', label: 'de engajamento' },
      { value: '~31 mil', label: 'views por dia, em média' },
      { value: '67,5%', label: 'das views vêm do Para Você' },
    ],
    bars: [
      {
        title: 'De onde vêm as views',
        items: [
          { label: 'Para você', value: 67.5, display: '67,5%' },
          { label: 'Perfil', value: 23.2, display: '23,2%' },
          { label: 'Pesquisa', value: 7.8, display: '7,8%' },
          { label: 'Seguindo', value: 1.5, display: '1,5%' },
        ],
      },
      {
        title: 'Idade de quem assiste',
        items: [
          { label: '18 a 24', value: 39.2, display: '39,2%' },
          { label: '25 a 34', value: 38.4, display: '38,4%' },
          { label: '35 a 44', value: 12.9, display: '12,9%' },
          { label: '45 ou mais', value: 9.5, display: '9,5%' },
        ],
      },
    ],
    facts: [
      { title: 'De onde assistem', value: '97,4% Brasil', note: 'Portugal 1,6% · México 0,4%' },
      { title: 'Melhor horário', value: '18h', note: 'seguidores mais ativos · pico de views na sexta, 12h–13h' },
    ],
  },
  {
    id: 'instagram',
    name: 'Instagram',
    url: 'https://www.instagram.com/patojoga_ofc/',
    followers: '25,3 mil',
    followersLabel: 'seguidores',
    period: 'Últimos 90 dias, até 23/10/2026',
    metrics: [
      { value: '728,9 mil', label: 'visualizações' },
      { value: '199,8 mil', label: 'contas alcançadas' },
      { value: '84 mil', label: 'interações' },
      { value: '+5,2 mil', label: 'novos seguidores' },
    ],
    highlights: [
      { value: '71,9%', label: 'das views vêm de quem ainda não segue' },
      { value: '240 mil', label: 'views só nos últimos 30 dias' },
    ],
    bars: [
      {
        title: 'Views por formato',
        items: [
          { label: 'Reels', value: 100, display: '607 mil' },
          { label: 'Stories', value: 17.5, display: '106 mil' },
          { label: 'Posts', value: 1.5, display: '6,7 mil' },
        ],
      },
    ],
    facts: [
      { title: 'Quem acompanha', value: '80,6%', note: 'têm de 18 a 34 anos' },
      { title: 'De onde acompanham', value: '96,2% Brasil', note: '2,3% em Portugal' },
    ],
  },
  {
    id: 'youtube',
    name: 'YouTube',
    url: 'https://www.youtube.com/@PatoJoga_ofc',
    followers: '7,77 mil',
    followersLabel: 'inscritos · 85 vídeos',
    period: 'Canal @PatoJoga_ofc',
    metrics: [
      { value: '7,77 mil', label: 'inscritos' },
      { value: '85', label: 'vídeos publicados' },
    ],
    highlights: [],
    bars: [],
    facts: [],
    videos: [
      { title: 'Pato no 99 Noites na floresta | FT. Kaish (Sasuke)', views: '8,6 mil views' },
      { title: 'PATO DONALD FOI PRO ROUND 6', views: '3,8 mil views' },
      { title: 'Pato Tilto GERAL na Sem Class (Ficaram Malucos)', views: '1,8 mil views' },
      { title: 'O MELHOR QUARTETO DO VALORANT | O QUARTETO FANTASTICO', views: '1,1 mil views' },
    ],
  },
];

export const events = [
  {
    name: 'BGS 2026',
    place: 'Brasil Game Show · São Paulo',
    text:
      'Primeiro evento de games que fui como "Pato Joga", fui credenciado, conheci pessoas maravilhosas e fiz networking com pessoas que me conheciam somente online!',
    photos: ['/img/bgs-1.jpg', '/img/bgs-2.jpg'],
  },
  {
    name: 'Copa Cavalo',
    place: 'na Liquid',
    text:
      'Fui eu e o P4ck, representando a STG na Copa Cavalo, conheci pessoas de nome como o "Kipins" conhecido no cenário de Valorant e acompanhei o campeonato do começo ao fim fazendo muito networking e gravando conteúdo.',
    photos: ['/img/copa-1.jpg', '/img/copa-2.jpg'],
  },
];

export type FormatIcon = 'video' | 'reels' | 'stories' | 'live' | 'event' | 'youtube' | 'pack';

export const formats: { icon: FormatIcon; title: string; text: string }[] = [
  { icon: 'video', title: 'Vídeo no TikTok', text: 'Marca integrada no conteúdo, no estilo do canal' },
  { icon: 'reels', title: 'Reels no Instagram', text: 'Pode ser collab com o perfil da marca' },
  { icon: 'stories', title: 'Sequência de Stories', text: '3 stories com link para a marca' },
  { icon: 'live', title: 'Ação em live', text: 'Menção, desafio ou gameplay patrocinado' },
  { icon: 'event', title: 'Presença em evento', text: 'Cobertura ao vivo e conteúdo no estande' },
  { icon: 'youtube', title: 'Vídeo no YouTube', text: 'Vídeo longo com a marca integrada, no estilo do canal' },
  { icon: 'pack', title: 'Pacote completo', text: 'TikTok + Instagram + YouTube' },
];
