import { prisma } from '@/lib/prisma'
import { formatCurrency, formatDate } from '@/lib/utils'
import { Plus, Trash2, Wallet, ArrowDownCircle, ArrowUpCircle, PiggyBank, TrendingUp } from 'lucide-react'
import { addDespesa, deleteDespesa } from '@/actions/financeiro'
import { cn } from '@/lib/utils'

export default async function FinanceiroPage() {
  const [vendas, estoque, despesas] = await Promise.all([
    prisma.venda.findMany(),
    prisma.estoque.findMany(),
    prisma.despesa.findMany({ orderBy: { data: 'desc' } })
  ])

  const totalVendido = vendas.reduce((acc, v) => acc + v.valor_total, 0)
  const totalInvestido = estoque.reduce((acc, e) => acc + e.valor_pago, 0)
  const totalDespesas = despesas.reduce((acc, d) => acc + d.valor, 0)
  
  const lucroBruto = totalVendido - totalInvestido
  const lucroLiquido = totalVendido - totalInvestido - totalDespesas

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Financeiro</h1>
          <p className="text-gray-400">Visão geral da saúde financeira do seu negócio.</p>
        </div>

        <div className="flex items-center gap-2 bg-[#111] p-1 rounded-lg border border-white/5">
          <button className="px-4 py-2 text-xs font-bold bg-[#c5a059] text-black rounded-md">Hoje</button>
          <button className="px-4 py-2 text-xs font-bold text-gray-400 hover:text-white transition-all">Semana</button>
          <button className="px-4 py-2 text-xs font-bold text-gray-400 hover:text-white transition-all">Mês</button>
          <button className="px-4 py-2 text-xs font-bold text-gray-400 hover:text-white transition-all">Ano</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <FinanceCard 
          title="Total Vendido" 
          value={formatCurrency(totalVendido)} 
          icon={ArrowUpCircle}
          color="text-green-500"
        />
        <FinanceCard 
          title="Total Investido" 
          value={formatCurrency(totalInvestido)} 
          icon={ArrowDownCircle}
          color="text-red-500"
        />
        <FinanceCard 
          title="Lucro Bruto" 
          value={formatCurrency(lucroBruto)} 
          icon={TrendingUp}
          color="text-blue-500"
        />
        <FinanceCard 
          title="Despesas" 
          value={formatCurrency(totalDespesas)} 
          icon={Wallet}
          color="text-orange-500"
        />
        <FinanceCard 
          title="Lucro Líquido" 
          value={formatCurrency(lucroLiquido)} 
          icon={PiggyBank}
          color={lucroLiquido >= 0 ? "text-[#c5a059]" : "text-red-500"}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Formulário de Despesas */}
        <div className="lg:col-span-1 bg-[#111] border border-[#c5a059]/10 rounded-xl p-6 h-fit">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Plus className="w-5 h-5 text-[#c5a059]" />
            Nova Despesa
          </h2>
          <form action={addDespesa} className="space-y-4">
            <div>
              <label className="block text-xs text-gray-400 mb-1 uppercase font-semibold">Descrição</label>
              <input name="descricao" required placeholder="Ex: Gás, Óleo, Embalagem" className="w-full bg-[#1a1a1a] border border-[#333] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#c5a059]" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-gray-400 mb-1 uppercase font-semibold">Valor</label>
                <input name="valor" type="number" step="0.01" required className="w-full bg-[#1a1a1a] border border-[#333] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#c5a059]" />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1 uppercase font-semibold">Categoria</label>
                <select name="categoria" className="w-full bg-[#1a1a1a] border border-[#333] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#c5a059]">
                  <option value="GAS">Gás</option>
                  <option value="OLEO">Óleo</option>
                  <option value="EMBALAGEM">Embalagem</option>
                  <option value="ENTREGA">Entrega</option>
                  <option value="OUTROS">Outros</option>
                </select>
              </div>
            </div>
            <button type="submit" className="w-full bg-[#c5a059] hover:bg-[#b08e4d] text-black font-bold py-3 rounded-lg transition-all flex items-center justify-center gap-2">
              <Plus className="w-5 h-5" />
              Adicionar Despesa
            </button>
          </form>
        </div>

        {/* Lista de Despesas */}
        <div className="lg:col-span-2 bg-[#111] border border-[#c5a059]/10 rounded-xl overflow-hidden">
          <div className="p-6 border-b border-[#c5a059]/10">
            <h2 className="text-xl font-bold">Histórico de Despesas</h2>
          </div>
          <table className="w-full text-left">
            <thead className="bg-[#1a1a1a] text-gray-400 text-sm uppercase">
              <tr>
                <th className="px-6 py-4 font-medium">Data</th>
                <th className="px-6 py-4 font-medium">Descrição</th>
                <th className="px-6 py-4 font-medium">Categoria</th>
                <th className="px-6 py-4 font-medium">Valor</th>
                <th className="px-6 py-4 font-medium text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#c5a059]/5">
              {despesas.map((despesa) => (
                <tr key={despesa.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-400">{formatDate(despesa.data)}</td>
                  <td className="px-6 py-4 text-sm font-medium">{despesa.descricao}</td>
                  <td className="px-6 py-4">
                    <span className="bg-[#c5a059]/10 text-[#c5a059] text-[10px] font-bold px-2 py-1 rounded">
                      {despesa.categoria}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-red-400">{formatCurrency(despesa.valor)}</td>
                  <td className="px-6 py-4 text-right">
                    <form action={deleteDespesa.bind(null, despesa.id)}>
                      <button className="text-red-500 hover:text-red-400 transition-colors">
                        <Trash2 className="w-4 h-4 ml-auto" />
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
              {despesas.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                    Nenhuma despesa extra registrada.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function FinanceCard({ title, value, icon: Icon, color }: any) {
  return (
    <div className="bg-[#111] border border-[#c5a059]/10 rounded-xl p-6">
      <div className="flex items-center gap-4 mb-4">
        <div className="p-2 bg-white/5 rounded-lg">
          <Icon className={cn("w-6 h-6", color)} />
        </div>
        <p className="text-gray-400 text-sm font-medium">{title}</p>
      </div>
      <h3 className={cn("text-2xl font-bold", color)}>{value}</h3>
    </div>
  )
}
