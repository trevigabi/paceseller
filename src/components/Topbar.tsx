import { Bell, ChevronDown, Search, ShoppingBag, Sparkles } from 'lucide-react'

export function Topbar() {
  return (
    <header className="flex h-16 shrink-0 items-center gap-4 border-b border-gray-200 bg-white px-4">
      <div className="flex w-60 shrink-0 items-center gap-2.5">
        <div className="flex size-9 items-center justify-center rounded-lg bg-gray-900 text-base font-bold text-white">
          P
        </div>
        <div className="leading-tight">
          <p className="text-sm font-bold text-gray-900">Pace Seller</p>
          <p className="text-[11px] font-medium tracking-wide text-gray-400">
            TESLA FOOTWEAR
          </p>
        </div>
      </div>

      <div className="relative max-w-xl flex-1">
        <Search
          size={16}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          type="text"
          placeholder="Buscar clientes, produtos, pedidos, campanhas..."
          className="w-full rounded-lg border border-gray-200 bg-white py-2 pl-9 pr-12 text-sm text-gray-700 placeholder:text-gray-400 focus:border-gray-300 focus:outline-none"
        />
        <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md border border-gray-200 px-1.5 py-0.5 text-[11px] font-medium text-gray-400">
          ⌘ K
        </kbd>
      </div>

      <div className="ml-auto flex items-center gap-3">
        <button className="flex items-center gap-2.5 rounded-lg border border-gray-200 py-1.5 pl-2.5 pr-3">
          <ShoppingBag size={16} className="text-gray-500" />
          <span className="text-left leading-tight">
            <span className="block text-[11px] text-gray-400">Carrinho ativo</span>
            <span className="block text-sm font-semibold text-gray-900">Silva & Santos</span>
          </span>
          <ChevronDown size={15} className="text-gray-400" />
        </button>

        <button className="flex items-center gap-2 rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white">
          <Sparkles size={16} />
          Planejador IA
        </button>

        <button className="relative flex size-9 items-center justify-center rounded-lg border border-gray-200 text-gray-500">
          <Bell size={17} />
          <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-semibold text-white">
            3
          </span>
        </button>

        <button className="flex items-center gap-2.5 pl-1">
          <span className="flex size-9 items-center justify-center rounded-full bg-gray-900 text-sm font-semibold text-white">
            RS
          </span>
          <span className="text-left leading-tight">
            <span className="block text-sm font-semibold text-gray-900">Ricardo Silva</span>
            <span className="block text-xs text-gray-400">Representante</span>
          </span>
          <ChevronDown size={15} className="text-gray-400" />
        </button>
      </div>
    </header>
  )
}
