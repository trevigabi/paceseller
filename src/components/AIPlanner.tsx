import { Info, Send, Sparkles, X } from 'lucide-react'
import { aiSuggestions } from '../data/dashboard'

export function AIPlanner() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles size={16} className="text-gray-700" />
          <span className="text-sm font-semibold text-gray-900">Planejador IA</span>
          <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[11px] font-medium text-gray-500">
            Beta
          </span>
        </div>
        <button className="text-gray-400 hover:text-gray-600">
          <X size={16} />
        </button>
      </div>

      <p className="mt-3 text-base font-semibold leading-snug text-gray-900">
        Posso te ajudar a montar um pedido inteligente.
      </p>
      <p className="mt-1 text-sm text-gray-500">
        Me conte o objetivo da compra e eu faço o resto.
      </p>

      <div className="mt-3 grid grid-cols-2 gap-2">
        {aiSuggestions.map((suggestion) => (
          <button
            key={suggestion}
            className="rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            {suggestion}
          </button>
        ))}
      </div>

      <div className="relative mt-3">
        <input
          type="text"
          placeholder="Ex.: Repor estoque da loja Silva & Santos"
          className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-3 pr-11 text-sm text-gray-700 placeholder:text-gray-400 focus:border-gray-300 focus:outline-none"
        />
        <button className="absolute right-1.5 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-md bg-gray-900 text-white">
          <Send size={13} />
        </button>
      </div>

      <p className="mt-2 flex items-center gap-1 text-xs text-gray-400">
        <Info size={12} />
        IA treinada com seus dados de sell-out
      </p>
    </div>
  )
}
