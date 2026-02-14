import { prisma } from '@/lib/prisma'
import { formatCurrency, formatDateTime } from '@/lib/utils'
import { Trash2 } from 'lucide-react'
import { deleteVenda } from '@/actions/vendas'
import { cn } from '@/lib/utils'
import { VendaForm } from '@/components/VendaForm'

export default async function VendasPage() {
  const vendas = await prisma.venda.findMany({
    orderBy: { data_venda: 'desc' },
  })

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-bold">Vendas</h1>
          <p className="text-gray-400">Registre e acompanhe suas vendas.</p>
        </div>
        
        <VendaForm />
      </div>

      <div className="bg-[#111] border border-[#c5a059]/10 rounded-xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-[#1a1a1a] text-gray-400 text-sm uppercase">
            <tr>
              <th className="px-6 py-4 font-medium">Data/Hora</th>
              <th className="px-6 py-4 font-medium">Cliente</th>
              <th className="px-6 py-4 font-medium">Produto</th>
              <th className="px-6 py-4 font-medium">Qtd</th>
              <th className="px-6 py-4 font-medium">Valor</th>
              <th className="px-6 py-4 font-medium">Pagamento</th>
              <th className="px-6 py-4 font-medium">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#c5a059]/5">
            {vendas.map((venda) => {
              const composicao = venda.composicao ? JSON.parse(venda.composicao) : null;
              
              return (
                <tr key={venda.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 text-sm">{formatDateTime(venda.data_venda)}</td>
                  <td className="px-6 py-4 text-sm text-gray-300">{venda.cliente || '-'}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1">
                      <span className={cn(
                        "px-2 py-0.5 rounded text-[10px] font-bold w-fit",
                        venda.tipo === 'QUEIJO' ? "bg-yellow-500/10 text-yellow-500" : 
                        venda.tipo === 'CARNE' ? "bg-red-500/10 text-red-500" :
                        venda.tipo === 'FRANGO' ? "bg-orange-500/10 text-orange-500" :
                        venda.tipo === 'KIBE' ? "bg-amber-700/10 text-amber-700" :
                        "bg-blue-500/10 text-blue-500"
                      )}>
                        {venda.tipo}
                      </span>
                      {composicao && (
                        <div className="text-[10px] text-gray-500 leading-tight">
                          {Object.entries(composicao)
                            .filter(([_, qtd]) => (qtd as number) > 0)
                            .map(([sabor, qtd]) => `${sabor}: ${qtd}`)
                            .join(', ')}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm">{venda.quantidade}</td>
                  <td className="px-6 py-4 text-sm font-bold text-green-500">{formatCurrency(venda.valor_total)}</td>
                  <td className="px-6 py-4 text-sm text-gray-400">{venda.forma_pagamento}</td>
                  <td className="px-6 py-4">
                    <form action={deleteVenda.bind(null, venda.id)}>
                      <button className="text-red-500 hover:text-red-400 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </form>
                  </td>
                </tr>
              )
            })}
            {vendas.length === 0 && (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center text-gray-500">
                  Nenhuma venda registrada.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
