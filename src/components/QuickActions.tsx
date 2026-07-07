import { FileText, Megaphone, Search, ShoppingCart, Sparkles } from 'lucide-react'
import { quickActions } from '../data/dashboard'

const icons: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  'novo-pedido': ShoppingCart,
  'buscar-cliente': Search,
  'buscar-produto': Search,
  'planejar-compra': Sparkles,
  'criar-campanha': Megaphone,
  'consultar-pedido': FileText,
}

export function QuickActions() {
  return (
    <section>
      <h2 className="text-base font-semibold text-gray-900">Ações rápidas</h2>
      <p className="text-sm text-gray-500">Escolha o que deseja fazer agora.</p>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {quickActions.map((action) => {
          const Icon = icons[action.id]
          return (
            <button
              key={action.id}
              className="flex flex-col items-start gap-2 rounded-xl border border-gray-200 bg-white p-3.5 text-left hover:border-gray-300 hover:shadow-sm"
            >
              <Icon size={18} className="text-gray-700" />
              <span className="text-sm font-semibold text-gray-900">{action.title}</span>
              <span className="text-xs leading-snug text-gray-500">{action.description}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
