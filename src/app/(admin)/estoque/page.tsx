import { prisma } from '@/lib/prisma'
import { formatCurrency, formatDate } from '@/lib/utils'
import { Plus, Trash2, Package } from 'lucide-react'
import { addEstoque, deleteEstoque } from '@/actions/estoque'

export default async function EstoquePage() {
  const [itensEstoque, vendas] = await Promise.all([
    prisma.estoque.findMany({ orderBy: { data_compra: 'desc' } }),
    prisma.venda.findMany()
  ])

  // Função centralizada de cálculo de estoque (mesma lógica do dashboard)
  const getEstoqueAtual = (tipo: string) => {
    const totalEntradas = itensEstoque.filter(e => e.tipo === tipo).reduce((acc, e) => acc + e.quantidade, 0)
    
    const saidasDiretas = vendas.filter(v => v.tipo === tipo).reduce((acc, v) => acc + v.quantidade, 0)
    
    const saidasMistas = vendas.filter(v => v.tipo === 'MISTO' && v.composicao).reduce((acc, v) => {
      try {
        const comp = JSON.parse(v.composicao!)
        return acc + (comp[tipo] || 0)
      } catch (e) {
        if (tipo === 'QUEIJO' || tipo === 'CARNE') return acc + (v.quantidade / 2)
        return acc
      }
    }, 0)

    const saidasMistasAntigas = vendas.filter(v => v.tipo === 'MISTO' && !v.composicao).reduce((acc, v) => {
      if (tipo === 'QUEIJO' || tipo === 'CARNE') return acc + (v.quantidade / 2)
      return acc
    }, 0)

    return Math.max(0, totalEntradas - saidasDiretas - saidasMistas - saidasMistasAntigas)
  }

  const disponivelQueijo = getEstoqueAtual('QUEIJO')
  const disponivelCarne = getEstoqueAtual('CARNE')
  const disponivelFrango = getEstoqueAtual('FRANGO')
  const disponivelKibe = getEstoqueAtual('KIBE')

  const totais = {
    queijo: disponivelQueijo,
    carne: disponivelCarne,
    frango: disponivelFrango,
    kibe: disponivelKibe,
    investido: itensEstoque.reduce((acc, i) => acc + i.valor_pago, 0),
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Estoque</h1>
          <p className="text-gray-400">Gerencie seus pacotes de bolinhas.</p>
        </div>
        
        <AddEstoqueButton />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <div className="bg-[#111] border border-[#c5a059]/10 rounded-xl p-6">
          <p className="text-gray-400 text-sm">Queijo</p>
          <h3 className="text-2xl font-bold text-[#c5a059]">{totais.queijo} un</h3>
        </div>
        <div className="bg-[#111] border border-[#c5a059]/10 rounded-xl p-6">
          <p className="text-gray-400 text-sm">Carne</p>
          <h3 className="text-2xl font-bold text-[#c5a059]">{totais.carne} un</h3>
        </div>
        <div className="bg-[#111] border border-[#c5a059]/10 rounded-xl p-6">
          <p className="text-gray-400 text-sm">Frango</p>
          <h3 className="text-2xl font-bold text-[#c5a059]">{totais.frango} un</h3>
        </div>
        <div className="bg-[#111] border border-[#c5a059]/10 rounded-xl p-6">
          <p className="text-gray-400 text-sm">Kibe</p>
          <h3 className="text-2xl font-bold text-[#c5a059]">{totais.kibe} un</h3>
        </div>
        <div className="bg-[#111] border border-[#c5a059]/10 rounded-xl p-6">
          <p className="text-gray-400 text-sm">Investido</p>
          <h3 className="text-2xl font-bold text-green-500">{formatCurrency(totais.investido)}</h3>
        </div>
      </div>

      <div className="bg-[#111] border border-[#c5a059]/10 rounded-xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-[#1a1a1a] text-gray-400 text-sm uppercase">
            <tr>
              <th className="px-6 py-4 font-medium">Data</th>
              <th className="px-6 py-4 font-medium">Tipo</th>
              <th className="px-6 py-4 font-medium">Qtd</th>
              <th className="px-6 py-4 font-medium">Valor Pago</th>
              <th className="px-6 py-4 font-medium">Custo Unit.</th>
              <th className="px-6 py-4 font-medium">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#c5a059]/5">
            {itensEstoque.map((item) => (
              <tr key={item.id} className="hover:bg-white/5 transition-colors">
                <td className="px-6 py-4 text-sm">{formatDate(item.data_compra)}</td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "px-2 py-1 rounded text-xs font-bold",
                    item.tipo === 'QUEIJO' ? "bg-yellow-500/10 text-yellow-500" : 
                    item.tipo === 'CARNE' ? "bg-red-500/10 text-red-500" :
                    item.tipo === 'FRANGO' ? "bg-orange-500/10 text-orange-500" :
                    "bg-amber-700/10 text-amber-700"
                  )}>
                    {item.tipo}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">{item.quantidade}</td>
                <td className="px-6 py-4 text-sm font-medium">{formatCurrency(item.valor_pago)}</td>
                <td className="px-6 py-4 text-sm text-gray-400">{formatCurrency(item.custo_unitario)}</td>
                <td className="px-6 py-4">
                  <form action={deleteEstoque.bind(null, item.id)}>
                    <button className="text-red-500 hover:text-red-400 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </form>
                </td>
              </tr>
            ))}
            {itensEstoque.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                  Nenhum pacote registrado no estoque.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

import { cn } from '@/lib/utils'

function AddEstoqueButton() {
  return (
    <form action={addEstoque} className="flex gap-4 items-end bg-[#1a1a1a] p-4 rounded-xl border border-[#c5a059]/10">
      <div>
        <label className="block text-xs text-gray-400 mb-1 uppercase">Tipo</label>
        <select name="tipo" className="bg-[#262626] border border-[#333] rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-[#c5a059]">
          <option value="QUEIJO">Queijo</option>
          <option value="CARNE">Carne</option>
          <option value="FRANGO">Frango</option>
          <option value="KIBE">Kibe</option>
        </select>
      </div>
      <div>
        <label className="block text-xs text-gray-400 mb-1 uppercase">Quantidade</label>
        <input name="quantidade" type="number" required className="bg-[#262626] border border-[#333] rounded px-3 py-2 text-sm text-white w-24 focus:outline-none focus:border-[#c5a059]" />
      </div>
      <div>
        <label className="block text-xs text-gray-400 mb-1 uppercase">Valor Pago</label>
        <input name="valor_pago" type="number" step="0.01" required className="bg-[#262626] border border-[#333] rounded px-3 py-2 text-sm text-white w-28 focus:outline-none focus:border-[#c5a059]" />
      </div>
      <button type="submit" className="bg-[#c5a059] hover:bg-[#b08e4d] text-black font-bold px-4 py-2 rounded flex items-center gap-2 transition-all">
        <Plus className="w-4 h-4" />
        Adicionar
      </button>
    </form>
  )
}
