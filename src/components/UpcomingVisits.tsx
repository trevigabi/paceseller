import { MapPin } from 'lucide-react'
import { visits } from '../data/dashboard'
import type { Visit } from '../types/dashboard'

const dotColor: Record<Visit['status'], string> = {
  urgent: 'bg-red-500',
  warning: 'bg-amber-400',
  ok: 'bg-emerald-500',
}

export function UpcomingVisits() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-900">Próximas visitas</h3>
        <button className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50">
          Ver agenda
        </button>
      </div>

      <div className="mt-3 flex flex-col divide-y divide-gray-100">
        {visits.map((visit) => (
          <div key={visit.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
            <span className={`size-2 shrink-0 rounded-full ${dotColor[visit.status]}`} />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-gray-900">
                {visit.time} <span className="font-semibold">{visit.client}</span>
              </p>
              <p className="text-sm text-gray-500">{visit.location}</p>
            </div>
            <MapPin size={16} className="shrink-0 text-gray-300" />
          </div>
        ))}
      </div>
    </div>
  )
}
