import { prisma } from '@/lib/prisma'
import { formatCurrency } from '@/lib/utils'
import { 
  ShoppingCart, 
  Package, 
  CircleDollarSign, 
  TrendingUp,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react'

export default async function DashboardPage() {
  const [vendas, estoque, despesas] = await Promise.all([
    prisma.venda.findMany(),
    prisma.estoque.findMany(),
    prisma.despesa.findMany()
  ])

  // Cálculos Básicos
  const totalVendido = vendas.reduce((acc, v) => acc + v.valor_total, 0)
  const totalInvestido = estoque.reduce((acc, e) => acc + e.valor_pago, 0)
  const totalDespesas = despesas.reduce((acc, d) => acc + d.valor, 0)
  const lucroLiquido = totalVendido - totalInvestido - totalDespesas

  // Função centralizada de cálculo de estoque
  const getEstoqueAtual = (tipo: string) => {
    const entradas = estoque.filter(e => e.tipo === tipo).reduce((acc, e) => acc + e.quantidade, 0)
    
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

    return Math.max(0, entradas - saidasDiretas - saidasMistas - saidasMistasAntigas)
  }

  const estoqueQueijo = getEstoqueAtual('QUEIJO')
  const estoqueCarne = getEstoqueAtual('CARNE')
  const estoqueFrango = getEstoqueAtual('FRANGO')
  const estoqueKibe = getEstoqueAtual('KIBE')

  const totalEntradas = (tipo: string) => estoque.filter(e => e.tipo === tipo).reduce((acc, e) => acc + e.quantidade, 0)
  const entradasQueijo = totalEntradas('QUEIJO')
  const entradasCarne = totalEntradas('CARNE')
  const entradasFrango = totalEntradas('FRANGO')
  const entradasKibe = totalEntradas('KIBE')

  const totalUnidades = estoqueQueijo + estoqueCarne + estoqueFrango + estoqueKibe

  // Cálculo de produto mais vendido
  const vendasPorTipo = vendas.reduce((acc: any, v) => {
    if (v.tipo === 'MISTO' && v.composicao) {
      try {
        const comp = JSON.parse(v.composicao)
        Object.entries(comp).forEach(([tipo, qtd]) => {
          acc[tipo] = (acc[tipo] || 0) + (qtd as number)
        })
      } catch (e) {
        acc['QUEIJO'] = (acc['QUEIJO'] || 0) + (v.quantidade / 2)
        acc['CARNE'] = (acc['CARNE'] || 0) + (v.quantidade / 2)
      }
    } else {
      acc[v.tipo] = (acc[v.tipo] || 0) + v.quantidade
    }
    return acc
  }, {})

  const maisVendido = Object.entries(vendasPorTipo).sort((a: any, b: any) => b[1] - a[1])[0] || ['N/A', 0]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-gray-400">Visão geral do negócio - Bolinhas do Lirio.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Vendido" 
          value={formatCurrency(totalVendido)} 
          icon={ShoppingCart}
          trend={vendas.length > 0 ? "+100%" : "0%"}
          trendType="up"
        />
        <StatCard 
          title="Mais Vendido" 
          value={`${maisVendido[0]}`} 
          subValue={`${maisVendido[1]} unidades`}
          icon={TrendingUp}
        />
        <StatCard 
          title="Lucro Líquido" 
          value={formatCurrency(lucroLiquido)} 
          icon={CircleDollarSign}
          trendType={lucroLiquido >= 0 ? "up" : "down"}
        />
        <StatCard 
          title="Estoque Total" 
          value={`${totalUnidades} un`} 
          icon={Package}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-[#111] border border-[#c5a059]/10 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-6">Status do Estoque</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InventoryItem 
              label="Queijo" 
              value={estoqueQueijo} 
              total={entradasQueijo} 
              colorClass="text-yellow-500" 
              barClass="bg-yellow-500" 
            />
            <InventoryItem 
              label="Carne" 
              value={estoqueCarne} 
              total={entradasCarne} 
              colorClass="text-red-500" 
              barClass="bg-red-500" 
            />
            <InventoryItem 
              label="Frango" 
              value={estoqueFrango} 
              total={entradasFrango} 
              colorClass="text-orange-500" 
              barClass="bg-orange-500" 
            />
            <InventoryItem 
              label="Kibe" 
              value={estoqueKibe} 
              total={entradasKibe} 
              colorClass="text-amber-700" 
              barClass="bg-amber-700" 
            />
          </div>
        </div>

        <div className="bg-[#111] border border-[#c5a059]/10 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-6">Alertas</h2>
          <div className="space-y-4">
            {(estoqueQueijo < 50 || estoqueCarne < 50 || estoqueFrango < 50 || estoqueKibe < 50) ? (
              <>
                <AlertItem label="Queijo" value={estoqueQueijo} color="yellow" />
                <AlertItem label="Carne" value={estoqueCarne} color="red" />
                <AlertItem label="Frango" value={estoqueFrango} color="orange" />
                <AlertItem label="Kibe" value={estoqueKibe} color="amber" />
              </>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-500 text-sm">Tudo em ordem com o estoque!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function StatCard({ title, value, subValue, icon: Icon, trend, trendType }: any) {
  return (
    <div className="bg-[#111] border border-[#c5a059]/10 rounded-xl p-6 hover:border-[#c5a059]/30 transition-all group">
      <div className="flex items-center justify-between mb-4">
        <div className="p-2 bg-[#c5a059]/5 rounded-lg border border-[#c5a059]/10 group-hover:border-[#c5a059]/30 transition-all">
          <Icon className="w-6 h-6 text-[#c5a059]" />
        </div>
        {trend && (
          <div className={`flex items-center gap-1 text-xs font-bold ${trendType === 'up' ? 'text-green-500' : 'text-red-500'}`}>
            {trendType === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
            {trend}
          </div>
        )}
      </div>
      <p className="text-gray-400 text-sm">{title}</p>
      <div className="flex items-baseline gap-2 mt-1">
        <h3 className="text-2xl font-bold">{value}</h3>
        {subValue && <span className="text-xs text-gray-500 font-medium">{subValue}</span>}
      </div>
    </div>
  )
}

function InventoryItem({ label, value, total, colorClass, barClass }: any) {
  return (
    <div className="bg-[#1a1a1a] p-6 rounded-xl border border-[#c5a059]/5">
      <p className="text-gray-400 text-sm mb-1">{label}</p>
      <div className="flex items-end justify-between">
        <h3 className={`text-3xl font-bold ${colorClass}`}>{value}</h3>
        <p className="text-xs text-gray-500 mb-1">unidades</p>
      </div>
      <div className="w-full bg-gray-800 h-2 rounded-full mt-4 overflow-hidden">
        <div 
          className={`${barClass} h-full rounded-full transition-all`} 
          style={{ width: `${Math.min(100, (value / (total || 1)) * 100)}%` }}
        />
      </div>
    </div>
  )
}

function AlertItem({ label, value, color }: any) {
  if (value >= 50) return null
  
  const colors: any = {
    yellow: "text-yellow-500 bg-yellow-500/5 border-yellow-500/20",
    red: "text-red-500 bg-red-500/5 border-red-500/20",
    orange: "text-orange-500 bg-orange-500/5 border-orange-500/20",
    amber: "text-amber-700 bg-amber-700/5 border-amber-700/20"
  }

  return (
    <div className={`flex items-center gap-4 p-4 border rounded-lg ${colors[color]}`}>
      <AlertTriangle className="w-5 h-5 flex-shrink-0" />
      <div>
        <p className="text-sm font-medium">Estoque Baixo: {label}</p>
        <p className="text-xs opacity-70">Restam apenas {value} unidades.</p>
      </div>
    </div>
  )
}
