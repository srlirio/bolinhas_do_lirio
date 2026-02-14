import { prisma } from '@/lib/prisma'
import { 
  Clock, 
  CheckCircle2, 
  Truck, 
  XCircle, 
  Trash2, 
  MapPin, 
  Phone, 
  User,
  ShoppingBag
} from 'lucide-react'
import { atualizarStatusPedido, excluirPedido } from '@/actions/pedidos'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'

export default async function PedidosPage() {
  const pedidos = await prisma.pedido.findMany({
    orderBy: { data_pedido: 'desc' }
  })

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'PENDENTE': return <Clock className="text-amber-500" />
      case 'EM_PREPARO': return <Clock className="text-blue-500" />
      case 'ENTREGUE': return <CheckCircle2 className="text-green-500" />
      case 'CANCELADO': return <XCircle className="text-red-500" />
      default: return <Clock />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDENTE': return 'bg-amber-500/10 text-amber-500 border-amber-500/20'
      case 'EM_PREPARO': return 'bg-blue-500/10 text-blue-500 border-blue-500/20'
      case 'ENTREGUE': return 'bg-green-500/10 text-green-500 border-green-500/20'
      case 'CANCELADO': return 'bg-red-500/10 text-red-500 border-red-500/20'
      default: return ''
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Pedidos</h1>
          <p className="text-gray-400 text-sm">Gerencie os pedidos recebidos pelo site.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {pedidos.length === 0 ? (
          <div className="text-center py-20 bg-[#111] rounded-2xl border border-[#c5a059]/10">
            <ShoppingBag className="w-16 h-16 text-gray-700 mx-auto mb-4" />
            <p className="text-gray-500">Nenhum pedido recebido ainda.</p>
          </div>
        ) : (
          pedidos.map((pedido) => (
            <div key={pedido.id} className="bg-[#111] border border-[#c5a059]/10 rounded-2xl overflow-hidden hover:border-[#c5a059]/30 transition-all">
              <div className="p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="space-y-4 flex-1">
                    <div className="flex items-center gap-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(pedido.status)}`}>
                        {pedido.status}
                      </span>
                      <span className="text-gray-500 text-xs">
                        {format(new Date(pedido.data_pedido), "dd 'de' MMMM 'às' HH:mm", { locale: ptBR })}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      <div className="flex items-start gap-3">
                        <User className="w-5 h-5 text-[#c5a059] mt-1 shrink-0" />
                        <div>
                          <p className="text-xs text-gray-500 uppercase font-bold">Cliente</p>
                          <p className="text-white font-semibold">{pedido.cliente}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-[#c5a059] mt-1 shrink-0" />
                        <div>
                          <p className="text-xs text-gray-500 uppercase font-bold">Endereço</p>
                          <p className="text-white text-sm">{pedido.endereco}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Phone className="w-5 h-5 text-[#c5a059] mt-1 shrink-0" />
                        <div>
                          <p className="text-xs text-gray-500 uppercase font-bold">Telefone</p>
                          <p className="text-white font-semibold">{pedido.telefone}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <ShoppingBag className="w-5 h-5 text-[#c5a059] mt-1 shrink-0" />
                        <div>
                          <p className="text-xs text-gray-500 uppercase font-bold">Produto</p>
                          <p className="text-white font-semibold">{pedido.tipo} ({pedido.quantidade} un)</p>
                        </div>
                      </div>
                    </div>

                    {pedido.composicao && (
                      <div className="bg-black/40 p-3 rounded-lg border border-white/5">
                        <p className="text-[10px] text-gray-500 uppercase font-bold mb-1">Composição Sabores</p>
                        <p className="text-xs text-gray-300">
                          {Object.entries(JSON.parse(pedido.composicao))
                            .filter(([_, q]) => (q as number) > 0)
                            .map(([s, q]) => `${s}: ${q}`)
                            .join(' | ')}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 md:min-w-[200px]">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-gray-500 text-sm">Total:</span>
                      <span className="text-[#c5a059] font-bold text-xl">
                        {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(pedido.valor_total)}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <form action={atualizarStatusPedido.bind(null, pedido.id, 'EM_PREPARO')} className="flex-1">
                        <button className="w-full bg-blue-500/10 hover:bg-blue-500/20 text-blue-500 border border-blue-500/20 py-2 rounded-lg text-xs font-bold transition-all">
                          Preparar
                        </button>
                      </form>
                      <form action={atualizarStatusPedido.bind(null, pedido.id, 'ENTREGUE')} className="flex-1">
                        <button className="w-full bg-green-500/10 hover:bg-green-500/20 text-green-500 border border-green-500/20 py-2 rounded-lg text-xs font-bold transition-all">
                          Entregar
                        </button>
                      </form>
                    </div>

                    <div className="flex gap-2">
                      <form action={atualizarStatusPedido.bind(null, pedido.id, 'CANCELADO')} className="flex-1">
                        <button className="w-full bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 py-2 rounded-lg text-xs font-bold transition-all">
                          Cancelar
                        </button>
                      </form>
                      <form action={excluirPedido.bind(null, pedido.id)}>
                        <button className="p-2 bg-gray-500/10 hover:bg-red-500/10 text-gray-500 hover:text-red-500 border border-white/5 rounded-lg transition-all">
                          <Trash2 size={16} />
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
