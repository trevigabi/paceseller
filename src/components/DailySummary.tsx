import { AlertTriangle, Flag, ShoppingCart, Users } from 'lucide-react'

const rows = [
  { icon: Users, label: 'Clientes para visitar', value: '8' },
  { icon: ShoppingCart, label: 'Pedidos pendentes', value: '2' },
  { icon: AlertTriangle, label: 'Oportunidades críticas', value: '3' },
  { icon: Flag, label: 'Meta semanal', value: '85%', valueClass: 'text-emerald-600' },
]

export function DailySummary() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4">
      <h3 className="text-sm font-semibold text-gray-900">Resumo do dia</h3>
      <div className="mt-3 flex flex-col gap-3">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm text-gray-600">
              <row.icon size={16} className="text-gray-400" />
              {row.label}
            </span>
            <span className={`text-sm font-semibold text-gray-900 ${row.valueClass ?? ''}`}>
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
