export interface NewsItem {
  id: number
  title: string
  category: string
  summary: string
  date: string
  readTime: string
  image: string
  featured?: boolean
}

export interface GuideCard {
  id: number
  title: string
  icon: string
  difficulty: 'Fácil' | 'Médio' | 'Difícil' | 'Expert'
  duration: string
  completion: number
  image: string
  description: string
}

export interface Vehicle {
  id: number
  name: string
  type: string
  rarity: 'Comum' | 'Raro' | 'Épico' | 'Lendário'
  speed: number
  acceleration: number
  braking: number
  handling: number
  image: string
  price: string
}

export interface Character {
  id: number
  name: string
  role: string
  bio: string
  quote: string
  accent: string
  image: string
}

export interface MapMarker {
  id: number
  x: number
  y: number
  category: 'mission' | 'vehicle' | 'property' | 'weapon' | 'collectible' | 'secret' | 'event'
  label: string
  found: boolean
}

export interface Weapon {
  id: number
  name: string
  type: string
  rarity: 'Comum' | 'Raro' | 'Épico' | 'Lendário'
  damage: number
  range: number
  accuracy: number
  image: string
}

export interface CommunityPost {
  id: number
  author: string
  avatar: string
  content: string
  likes: number
  comments: number
  time: string
  image?: string
  badge?: string
}

export const NEWS: NewsItem[] = [
  {
    id: 1,
    title: 'Novo Trailer de GTA 6 Revela Vice City Expandida com Surpresas Impactantes',
    category: 'NOTÍCIAS',
    summary: 'O aguardado trailer mostrou extensas áreas de Vice City, incluindo novos bairros, interiores de estabelecimentos e cenas cinematográficas impressionantes com Lucia e Jason.',
    date: '14 JUL 2026',
    readTime: '5 min',
    image: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=1200&h=700&fit=crop&auto=format',
    featured: true,
  },
  {
    id: 2,
    title: 'Lucia e Jason: A Dinâmica dos Dois Protagonistas Revelada em Detalhes',
    category: 'PERSONAGENS',
    summary: 'Rockstar confirma narrativa paralela com escolhas que afetam o final do jogo.',
    date: '12 JUL 2026',
    readTime: '4 min',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&h=400&fit=crop&auto=format',
  },
  {
    id: 3,
    title: 'Mapa de Vice City Confirmado 3× Maior que Los Santos no GTA V',
    category: 'MAPA',
    summary: 'Novos detalhes sobre biomas, regiões interioranas e a expansão da área costeira.',
    date: '10 JUL 2026',
    readTime: '3 min',
    image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&h=400&fit=crop&auto=format',
  },
  {
    id: 4,
    title: 'Sistema de Veículos de GTA 6 Inclui Personalização Sem Precedentes',
    category: 'VEÍCULOS',
    summary: 'Mais de 400 veículos confirmados, com pintura procedural e danos físicos realistas.',
    date: '08 JUL 2026',
    readTime: '6 min',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&h=400&fit=crop&auto=format',
  },
  {
    id: 5,
    title: 'Data de Lançamento para PC Anunciada: Outubro de 2026',
    category: 'LANÇAMENTO',
    summary: 'Versão para PC chega com ray tracing completo e suporte a resolução 8K nativa.',
    date: '06 JUL 2026',
    readTime: '2 min',
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&h=400&fit=crop&auto=format',
  },
]

export const GUIDES: GuideCard[] = [
  {
    id: 1,
    title: 'Guia para Iniciantes',
    icon: '🎮',
    difficulty: 'Fácil',
    duration: '15 min',
    completion: 78,
    image: 'https://images.unsplash.com/photo-1616588589676-62b3bd4ff6d2?w=400&h=250&fit=crop&auto=format',
    description: 'Tudo que você precisa saber para começar em Vice City sem se perder.',
  },
  {
    id: 2,
    title: 'Como Ganhar Dinheiro Rápido',
    icon: '💰',
    difficulty: 'Médio',
    duration: '20 min',
    completion: 62,
    image: 'https://images.unsplash.com/photo-1518458028785-8fbcd101ebb9?w=400&h=250&fit=crop&auto=format',
    description: 'Os métodos mais rentáveis para acumular fortuna em Vice City.',
  },
  {
    id: 3,
    title: 'Melhores Veículos',
    icon: '🚗',
    difficulty: 'Fácil',
    duration: '10 min',
    completion: 91,
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=250&fit=crop&auto=format',
    description: 'Os carros mais rápidos, raros e onde encontrá-los no mapa.',
  },
  {
    id: 4,
    title: 'Missões Principais',
    icon: '⭐',
    difficulty: 'Difícil',
    duration: '45 min',
    completion: 44,
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=250&fit=crop&auto=format',
    description: 'Guia completo com dicas para todas as missões da campanha principal.',
  },
  {
    id: 5,
    title: 'Segredos do Mapa',
    icon: '🗺️',
    difficulty: 'Difícil',
    duration: '60 min',
    completion: 27,
    image: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=400&h=250&fit=crop&auto=format',
    description: 'Easter eggs, locais ocultos e segredos escondidos por toda Vice City.',
  },
  {
    id: 6,
    title: 'Guia de 100%',
    icon: '🏆',
    difficulty: 'Expert',
    duration: '120 min',
    completion: 15,
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=250&fit=crop&auto=format',
    description: 'O roteiro definitivo para completar absolutamente tudo no jogo.',
  },
  {
    id: 7,
    title: 'Configurações Gráficas',
    icon: '⚙️',
    difficulty: 'Fácil',
    duration: '8 min',
    completion: 83,
    image: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&h=250&fit=crop&auto=format',
    description: 'Configurações ideais para máximo desempenho e qualidade visual.',
  },
  {
    id: 8,
    title: 'Solução de Erros',
    icon: '🔧',
    difficulty: 'Médio',
    duration: '15 min',
    completion: 70,
    image: 'https://images.unsplash.com/photo-1555680206-e3980a8a4ca5?w=400&h=250&fit=crop&auto=format',
    description: 'Resolva os problemas mais comuns e crashes do jogo no PC e consoles.',
  },
]

export const VEHICLES: Vehicle[] = [
  {
    id: 1,
    name: 'Vice Turbo',
    type: 'Esportivo',
    rarity: 'Épico',
    speed: 95,
    acceleration: 90,
    braking: 85,
    handling: 80,
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=400&h=260&fit=crop&auto=format',
    price: '$890.000',
  },
  {
    id: 2,
    name: 'Neon Banshee',
    type: 'Hipercarro',
    rarity: 'Lendário',
    speed: 99,
    acceleration: 97,
    braking: 92,
    handling: 88,
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400&h=260&fit=crop&auto=format',
    price: '$2.100.000',
  },
  {
    id: 3,
    name: 'Palm Cruiser',
    type: 'SUV',
    rarity: 'Raro',
    speed: 72,
    acceleration: 68,
    braking: 74,
    handling: 71,
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400&h=260&fit=crop&auto=format',
    price: '$420.000',
  },
  {
    id: 4,
    name: 'Night Runner',
    type: 'Motocicleta',
    rarity: 'Épico',
    speed: 93,
    acceleration: 96,
    braking: 76,
    handling: 85,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=260&fit=crop&auto=format',
    price: '$380.000',
  },
  {
    id: 5,
    name: 'Pelican One',
    type: 'Lancha',
    rarity: 'Raro',
    speed: 78,
    acceleration: 72,
    braking: 65,
    handling: 70,
    image: 'https://images.unsplash.com/photo-1540946485063-a40da27545f8?w=400&h=260&fit=crop&auto=format',
    price: '$750.000',
  },
  {
    id: 6,
    name: 'Buzzard Pro',
    type: 'Helicóptero',
    rarity: 'Lendário',
    speed: 88,
    acceleration: 80,
    braking: 90,
    handling: 83,
    image: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=400&h=260&fit=crop&auto=format',
    price: '$3.500.000',
  },
]

export const CHARACTERS: Character[] = [
  {
    id: 1,
    name: 'Lucia Caminos',
    role: 'Protagonista',
    bio: 'Ex-presidiária com uma habilidade natural para sobreviver. Cresceu nas ruas de Vice City e agora busca uma saída digna para uma vida marcada pelo crime.',
    quote: 'Vice City me tirou tudo. Agora é minha vez.',
    accent: '#FF2E93',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=600&fit=crop&auto=format',
  },
  {
    id: 2,
    name: 'Jason Duval',
    role: 'Protagonista',
    bio: 'Ex-militar que trocou ordens por liberdade. Parceiro improvável de Lucia, seu código de honra é a única bússola que ainda segue — por enquanto.',
    quote: 'Confiança é boa. Uma Glock carregada é melhor.',
    accent: '#00C2FF',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=600&fit=crop&auto=format',
  },
  {
    id: 3,
    name: 'Vincenzo Petrosino',
    role: 'Antagonista',
    bio: 'Chefe da máfia italiana de Vice City. Elegante, calculista e absolutamente impiedoso. Controla metade do porto e um terço dos políticos locais.',
    quote: 'Os negócios são simples: ou você paga, ou você é o preço.',
    accent: '#8B5CF6',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop&auto=format',
  },
  {
    id: 4,
    name: 'Kayla Chen',
    role: 'Aliada',
    bio: 'Hacker e informante de elite. Vende informações para quem paga mais, mas tem um código próprio — nunca trabalha para quem faz mal a civis.',
    quote: 'Informação é a arma mais cara que existe.',
    accent: '#FF7A18',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=600&fit=crop&auto=format',
  },
]

export const MAP_MARKERS: MapMarker[] = [
  { id: 1, x: 18, y: 22, category: 'mission', label: 'Primeiro Passo', found: true },
  { id: 2, x: 35, y: 38, category: 'vehicle', label: 'Garagem Abandonada', found: true },
  { id: 3, x: 55, y: 25, category: 'property', label: 'Apartamento Starfish', found: false },
  { id: 4, x: 72, y: 18, category: 'secret', label: 'Easter Egg: Tubarão Fantasma', found: false },
  { id: 5, x: 62, y: 48, category: 'collectible', label: 'Cartão #01', found: true },
  { id: 6, x: 28, y: 55, category: 'weapon', label: 'Cache de Armas', found: true },
  { id: 7, x: 45, y: 68, category: 'mission', label: 'Resgate no Porto', found: false },
  { id: 8, x: 80, y: 60, category: 'event', label: 'Corrida Noturna', found: false },
  { id: 9, x: 15, y: 72, category: 'property', label: 'Armazém Industrial', found: false },
  { id: 10, x: 50, y: 42, category: 'vehicle', label: 'Vice Turbo Raro', found: true },
  { id: 11, x: 88, y: 38, category: 'collectible', label: 'Cartão #07', found: false },
  { id: 12, x: 40, y: 82, category: 'secret', label: 'Bunker Secreto', found: false },
  { id: 13, x: 68, y: 75, category: 'mission', label: 'A Grande Virada', found: false },
  { id: 14, x: 25, y: 35, category: 'weapon', label: 'Fuzil de Precisão', found: true },
  { id: 15, x: 58, y: 85, category: 'event', label: 'Festival de Verão', found: false },
]

export const WEAPONS: Weapon[] = [
  { id: 1, name: 'Pistola Vice', type: 'Pistola', rarity: 'Comum', damage: 45, range: 40, accuracy: 70, image: 'https://images.unsplash.com/photo-1595590424283-b8f17842773f?w=400&h=260&fit=crop&auto=format' },
  { id: 2, name: 'Rifle Kraken', type: 'Fuzil', rarity: 'Épico', damage: 88, range: 92, accuracy: 85, image: 'https://images.unsplash.com/photo-1595590424283-b8f17842773f?w=400&h=260&fit=crop&auto=format' },
  { id: 3, name: 'Shotgun Tropical', type: 'Escopeta', rarity: 'Raro', damage: 95, range: 25, accuracy: 55, image: 'https://images.unsplash.com/photo-1595590424283-b8f17842773f?w=400&h=260&fit=crop&auto=format' },
  { id: 4, name: 'SMG Phantom', type: 'Submetralhadora', rarity: 'Raro', damage: 60, range: 55, accuracy: 65, image: 'https://images.unsplash.com/photo-1595590424283-b8f17842773f?w=400&h=260&fit=crop&auto=format' },
  { id: 5, name: 'RPG Nightmare', type: 'Lançador', rarity: 'Lendário', damage: 100, range: 75, accuracy: 78, image: 'https://images.unsplash.com/photo-1595590424283-b8f17842773f?w=400&h=260&fit=crop&auto=format' },
  { id: 6, name: 'Sniper Viper', type: 'Sniper', rarity: 'Épico', damage: 92, range: 98, accuracy: 96, image: 'https://images.unsplash.com/photo-1595590424283-b8f17842773f?w=400&h=260&fit=crop&auto=format' },
]

export const COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: 1,
    author: 'ViceKing_BR',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop&auto=format',
    content: 'Encontrei o easter egg do tubarão fantasma! Aparece somente às 3:00 AM do horário do jogo na praia de Leonida. Detalhes no meu canal!',
    likes: 2847,
    comments: 341,
    time: '2h atrás',
    badge: 'Descobridor',
  },
  {
    id: 2,
    author: 'NeonRider_VC',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&auto=format',
    content: 'Completei 100% do jogo em 87 horas. Vice City é incrível. O final verdadeiro é absurdo!',
    likes: 1923,
    comments: 218,
    time: '5h atrás',
    image: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=600&h=300&fit=crop&auto=format',
    badge: 'Lendário',
  },
  {
    id: 3,
    author: 'LuciaFan22',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&auto=format',
    content: 'A missão "A Grande Virada" é de longe a melhor da campanha. A atuação da Lucia nessa cena é do nível de cinema.',
    likes: 1204,
    comments: 97,
    time: '8h atrás',
  },
]

export const CATEGORY_COLORS: Record<string, string> = {
  mission: '#FF2E93',
  vehicle: '#00C2FF',
  property: '#8B5CF6',
  weapon: '#FF7A18',
  collectible: '#FFD700',
  secret: '#00FF88',
  event: '#FF6B35',
}

export const CATEGORY_LABELS: Record<string, string> = {
  mission: 'Missões',
  vehicle: 'Veículos',
  property: 'Propriedades',
  weapon: 'Armas',
  collectible: 'Colecionáveis',
  secret: 'Segredos',
  event: 'Eventos',
}
