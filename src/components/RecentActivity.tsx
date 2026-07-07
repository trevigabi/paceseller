import { MessageSquare, Rocket, ShoppingCart } from 'lucide-react'
import { activities } from '../data/dashboard'
import type { ActivityIcon } from '../types/dashboard'

const iconConfig: Record<
  ActivityIcon,
  { icon: React.ComponentType<{ size?: number; className?: string }>; bg: string }
> = {
  order: { icon: ShoppingCart, bg: 'bg-emerald-500' },
  collection: { icon: Rocket, bg: 'bg-violet-500' },
  message: { icon: MessageSquare, bg: 'bg-amber-500' },
}

export function RecentActivity() {
  return (
    <section>
      <h2 className="text-base font-semibold text-gray-900">Atividades recentes</h2>

      <div className="mt-4 flex flex-col divide-y divide-gray-100 rounded-xl border border-gray-200 bg-white">
        {activities.map((activity) => {
          const { icon: Icon, bg } = iconConfig[activity.icon]
          return (
            <div key={activity.id} className="flex items-center gap-3 p-4">
              <span className={`flex size-10 shrink-0 items-center justify-center rounded-full ${bg}`}>
                <Icon size={17} className="text-white" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-gray-900">{activity.title}</p>
                <p className="truncate text-sm text-gray-500">{activity.description}</p>
              </div>
              <span className="shrink-0 text-sm text-gray-400">{activity.time}</span>
              <button className="shrink-0 rounded-lg border border-gray-200 px-3.5 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50">
                {activity.cta}
              </button>
            </div>
          )
        })}
      </div>
    </section>
  )
}
