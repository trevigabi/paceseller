import {
  BarChart3,
  BookOpen,
  Home,
  HelpCircle,
  Megaphone,
  Package,
  ShoppingCart,
  Sparkles,
  Users,
  FileText,
} from 'lucide-react'

interface NavItem {
  label: string
  icon: React.ComponentType<{ size?: number; className?: string }>
  badge?: number
  active?: boolean
}

interface NavSection {
  label: string
  items: NavItem[]
}

const sections: NavSection[] = [
  {
    label: 'VENDER',
    items: [
      { label: 'Clientes', icon: Users },
      { label: 'Pedidos', icon: Package },
      { label: 'Catálogo', icon: BookOpen },
      { label: 'Carrinhos', icon: ShoppingCart, badge: 4 },
      { label: 'Planejador IA', icon: Sparkles },
    ],
  },
  {
    label: 'CRIAR',
    items: [
      { label: 'Marketing Studio', icon: Sparkles },
      { label: 'Campanhas', icon: Megaphone },
    ],
  },
  {
    label: 'ANALISAR',
    items: [
      { label: 'Inteligência', icon: BarChart3 },
      { label: 'Relatórios', icon: FileText },
    ],
  },
]

export function Sidebar() {
  return (
    <aside className="flex h-full w-60 shrink-0 flex-col justify-between border-r border-gray-200 bg-white px-3 py-4">
      <div>
        <button className="mb-2 flex w-full items-center gap-2.5 rounded-lg bg-gray-900 px-3 py-2 text-sm font-semibold text-white">
          <Home size={17} />
          Início
        </button>

        <nav className="mt-2 flex flex-col gap-4">
          {sections.map((section) => (
            <div key={section.label}>
              <p className="mb-1 px-3 text-xs font-semibold tracking-wide text-gray-400">
                {section.label}
              </p>
              <div className="flex flex-col gap-0.5">
                {section.items.map((item) => (
                  <button
                    key={item.label}
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                  >
                    <item.icon size={17} className="text-gray-500" />
                    <span className="flex-1 text-left">{item.label}</span>
                    {item.badge !== undefined && (
                      <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-semibold text-gray-600">
                        {item.badge}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </nav>
      </div>

      <div className="flex flex-col gap-3">
        <div className="rounded-xl border border-gray-200 p-3">
          <p className="text-xs font-medium text-gray-500">Meta da semana</p>
          <p className="mt-1 text-sm font-semibold text-gray-900">
            R$ 128.400 / R$ 150.000
          </p>
          <div className="mt-2 h-1.5 w-full rounded-full bg-gray-100">
            <div className="h-1.5 rounded-full bg-emerald-500" style={{ width: '85%' }} />
          </div>
          <p className="mt-1.5 text-xs text-gray-500">85% da meta</p>
        </div>

        <button className="flex items-center gap-2 px-2 text-sm font-medium text-gray-500 hover:text-gray-700">
          <HelpCircle size={16} />
          Central de Ajuda
        </button>
      </div>
    </aside>
  )
}
