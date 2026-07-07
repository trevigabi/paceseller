export type OpportunityTag = 'critico' | 'oportunidade' | 'alta' | 'colecao'

export interface Opportunity {
  id: string
  tag: OpportunityTag
  tagLabel: string
  title: string
  subtitle: string
  location?: string
  detail: string
  description: string
  cta: string
}

export interface QuickAction {
  id: string
  title: string
  description: string
}

export type ActivityIcon = 'order' | 'collection' | 'message'

export interface Activity {
  id: string
  icon: ActivityIcon
  title: string
  description: string
  time: string
  cta: string
}

export interface Visit {
  id: string
  time: string
  client: string
  location: string
  status: 'urgent' | 'warning' | 'ok'
}
