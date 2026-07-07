import type { Activity, Opportunity, QuickAction, Visit } from '../types/dashboard'

export const opportunities: Opportunity[] = [
  {
    id: 'estoque-critico',
    tag: 'critico',
    tagLabel: 'CRÍTICO',
    title: 'Estoque crítico',
    subtitle: 'Silva & Santos',
    location: 'Porto Alegre - RS',
    detail: 'Estoque acaba em 4 dias',
    description: 'Ruptura iminente do modelo Tech-Walk 24.',
    cta: 'Abrir pedido',
  },
  {
    id: 'queda-vendas',
    tag: 'oportunidade',
    tagLabel: 'ALTA OPORTUNIDADE',
    title: 'Queda de vendas',
    subtitle: 'Boutique Premium',
    location: 'Curitiba - PR',
    detail: '-22% nas vendas (60 dias)',
    description: 'Oportunidade de reposição com mix ajustado.',
    cta: 'Ver sugestão IA',
  },
  {
    id: 'produto-alta',
    tag: 'alta',
    tagLabel: 'EM ALTA',
    title: 'Produto em alta',
    subtitle: 'Tesla Aero Light G2',
    detail: '+34% sell-out (30 dias)',
    description: 'Alta procura na sua região. Margem 41%.',
    cta: 'Ver produto',
  },
  {
    id: 'colecao-winter',
    tag: 'colecao',
    tagLabel: 'NOVA COLEÇÃO',
    title: 'Coleção Winter Tech',
    subtitle: 'Lançamento nacional',
    detail: 'Coleção liberada para sua carteira.',
    description: 'Grade completa disponível.',
    cta: 'Explorar coleção',
  },
]

export const quickActions: QuickAction[] = [
  { id: 'novo-pedido', title: 'Novo pedido', description: 'Criar pedido para um cliente' },
  { id: 'buscar-cliente', title: 'Buscar cliente', description: 'Consultar e abrir cliente' },
  { id: 'buscar-produto', title: 'Buscar produto', description: 'Encontrar produtos e coleções' },
  { id: 'planejar-compra', title: 'Planejar compra', description: 'Deixar a IA sugerir o melhor mix' },
  { id: 'criar-campanha', title: 'Criar campanha', description: 'Gerar peças com IA para sua loja' },
  { id: 'consultar-pedido', title: 'Consultar pedido', description: 'Acompanhar status de pedidos' },
]

export const activities: Activity[] = [
  {
    id: 'pedido-88291',
    icon: 'order',
    title: 'Pedido #88291 foi faturado',
    description: 'Silva & Santos • Valor: R$ 12.480,00',
    time: 'Há 36 min',
    cta: 'Ver pedido',
  },
  {
    id: 'colecao-winter-2026',
    icon: 'collection',
    title: 'Coleção Winter Tech 2026 foi liberada',
    description: '22 produtos disponíveis',
    time: 'Há 2 h',
    cta: 'Explorar',
  },
  {
    id: 'mensagem-industria',
    icon: 'message',
    title: 'Mensagem da indústria',
    description: 'Atualização sobre prazos de entrega e abastecimento.',
    time: 'Há 5 h',
    cta: 'Ler',
  },
]

export const visits: Visit[] = [
  { id: 'silva-santos', time: '10:00', client: 'Silva & Santos', location: 'Porto Alegre - RS', status: 'urgent' },
  { id: 'sport-style', time: '14:30', client: 'Sport Style', location: 'Caxias do Sul - RS', status: 'warning' },
  { id: 'urban-store', time: '16:00', client: 'Urban Store', location: 'Novo Hamburgo - RS', status: 'ok' },
]

export const aiSuggestions = ['Repor estoque', 'Nova coleção', 'Liquidação', 'Primeira compra']
