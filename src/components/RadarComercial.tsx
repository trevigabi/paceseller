import { BarChart3, Flame, Footprints, Snowflake, Star } from 'lucide-react'
import { opportunities } from '../data/dashboard'
import type { OpportunityTag } from '../types/dashboard'

interface TagStyle {
  badgeBg: string
  badgeText: string
  cardBg: string
  cardBorder: string
  iconBg: string
  iconColor: string
  iconBorder: string
  icon: React.ComponentType<{ size?: number; className?: string }>
  buttonVariant: 'solid' | 'outline'
  thumbnail?: boolean
}

const tagStyles: Record<OpportunityTag, TagStyle> = {
  critico: {
    badgeBg: 'bg-red-50',
    badgeText: 'text-red-600',
    cardBg: 'bg-red-50/50',
    cardBorder: 'border-red-100',
    iconBg: 'bg-white',
    iconColor: 'text-red-500',
    iconBorder: 'border-red-200',
    icon: Flame,
    buttonVariant: 'solid',
  },
  oportunidade: {
    badgeBg: 'bg-orange-50',
    badgeText: 'text-orange-600',
    cardBg: 'bg-orange-50/50',
    cardBorder: 'border-orange-100',
    iconBg: 'bg-white',
    iconColor: 'text-orange-500',
    iconBorder: 'border-orange-200',
    icon: BarChart3,
    buttonVariant: 'outline',
  },
  alta: {
    badgeBg: 'bg-emerald-50',
    badgeText: 'text-emerald-600',
    cardBg: 'bg-emerald-50/50',
    cardBorder: 'border-emerald-100',
    iconBg: 'bg-gray-900',
    iconColor: 'text-white',
    iconBorder: 'border-gray-900',
    icon: Footprints,
    buttonVariant: 'solid',
    thumbnail: true,
  },
  colecao: {
    badgeBg: 'bg-violet-50',
    badgeText: 'text-violet-600',
    cardBg: 'bg-violet-50/50',
    cardBorder: 'border-violet-100',
    iconBg: 'bg-violet-500',
    iconColor: 'text-white',
    iconBorder: 'border-violet-500',
    icon: Snowflake,
    buttonVariant: 'solid',
    thumbnail: true,
  },
}

export function RadarComercial() {
  return (
    <section>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Star size={18} className="text-gray-700" />
          <div>
            <h2 className="text-base font-semibold text-gray-900">Radar Comercial</h2>
            <p className="text-sm text-gray-500">
              Suas principais oportunidades, ordenadas por prioridade.
            </p>
          </div>
        </div>
        <button className="shrink-0 rounded-lg border border-gray-200 px-3.5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
          Ver todas oportunidades
        </button>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {opportunities.map((opp) => {
          const style = tagStyles[opp.tag]
          const Icon = style.icon
          return (
            <div
              key={opp.id}
              className={`flex flex-col rounded-xl border ${style.cardBorder} ${style.cardBg} p-4`}
            >
              <div className="flex items-start justify-between">
                <span
                  className={`rounded-md ${style.badgeBg} ${style.badgeText} px-2 py-1 text-[11px] font-semibold tracking-wide`}
                >
                  {opp.tagLabel}
                </span>
                <span
                  className={`flex size-9 items-center justify-center rounded-full border ${style.iconBorder} ${style.iconBg}`}
                >
                  <Icon size={16} className={style.iconColor} />
                </span>
              </div>

              <div className="mt-3">
                <p className="text-sm font-semibold text-gray-900">{opp.title}</p>
                <p className="text-sm font-semibold text-gray-900">{opp.subtitle}</p>
                {opp.location && <p className="text-sm text-gray-500">{opp.location}</p>}
              </div>

              <div className="mt-3 flex-1 space-y-1">
                <p className="text-sm font-medium text-gray-800">{opp.detail}</p>
                <p className="text-sm text-gray-500">{opp.description}</p>
              </div>

              <button
                className={`mt-4 w-full rounded-lg py-2 text-sm font-semibold ${
                  style.buttonVariant === 'solid'
                    ? 'bg-gray-900 text-white hover:bg-gray-800'
                    : 'border border-gray-300 bg-white text-gray-900 hover:bg-gray-50'
                }`}
              >
                {opp.cta}
              </button>
            </div>
          )
        })}
      </div>
    </section>
  )
}
