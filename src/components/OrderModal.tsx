'use client'

import { useState } from 'react'
import { X, MapPin, Phone, User, CreditCard, ShoppingBag } from 'lucide-react'

interface OrderModalProps {
  isOpen: boolean
  onClose: () => void
  product: {
    tipo: string
    nome: string
    preco: number
  } | null
}

export function OrderModal({ isOpen, onClose, product }: OrderModalProps) {
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    nome: '',
    endereco: '',
    telefone: '',
    quantidade: 10,
    forma_pagamento: 'PIX',
    sabores: {
      QUEIJO: 0,
      CARNE: 0,
      FRANGO: 0,
      KIBE: 0
    }
  })

  if (!isOpen || !product) return null

  const isMisto = product.tipo === 'MISTO'
  const totalSabores = Object.values(formData.sabores).reduce((a, b) => a + b, 0)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Lógica para enviar pedido
    const totalVenda = product.preco * (formData.quantidade / 10) // Exemplo: preco é por 10 unidades?
    // Ajustar conforme regra de negócio (preço por unidade ou por pacote)
    
    // Simulação de envio para WhatsApp
    const msg = `*Novo Pedido - Bolinhas do Lirio*\n\n` +
                `*Cliente:* ${formData.nome}\n` +
                `*Produto:* ${product.nome}\n` +
                `*Quantidade:* ${formData.quantidade} unidades\n` +
                (isMisto ? `*Sabores:* ${Object.entries(formData.sabores).filter(([_, q]) => q > 0).map(([s, q]) => `${s}: ${q}`).join(', ')}\n` : '') +
                `*Endereço:* ${formData.endereco}\n` +
                `*Pagamento:* ${formData.forma_pagamento}\n` +
                `*Telefone:* ${formData.telefone}`

    const whatsappUrl = `https://wa.me/556993966573?text=${encodeURIComponent(msg)}`
    
    // Opcional: Salvar no banco via Server Action aqui
    
    window.open(whatsappUrl, '_blank')
    setLoading(false)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-[#111] border border-[#c5a059]/30 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
        <div className="p-6 border-b border-[#c5a059]/10 bg-[#1a1a1a] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingBag className="text-[#c5a059]" />
            <h2 className="text-xl font-bold text-white">Finalizar Pedido</h2>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          {/* Resumo do Produto */}
          <div className="bg-[#c5a059]/10 border border-[#c5a059]/20 p-4 rounded-xl flex justify-between items-center">
            <div>
              <p className="text-xs text-[#c5a059] uppercase font-bold tracking-wider">Produto Selecionado</p>
              <p className="text-lg font-bold text-white">{product.nome}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500 uppercase font-bold">Total Est.</p>
              <p className="text-xl font-bold text-[#c5a059]">
                {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.preco)}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs text-gray-400 mb-1 uppercase font-bold">Seu Nome</label>
              <div className="relative">
                <input 
                  required
                  type="text"
                  value={formData.nome}
                  onChange={e => setFormData({...formData, nome: e.target.value})}
                  className="w-full bg-[#1a1a1a] border border-[#333] rounded-xl pl-10 pr-4 py-3 text-white focus:outline-none focus:border-[#c5a059] transition-all"
                  placeholder="Como podemos te chamar?"
                />
                <User className="w-5 h-5 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div>
              <label className="block text-xs text-gray-400 mb-1 uppercase font-bold">Endereço de Entrega</label>
              <div className="relative">
                <input 
                  required
                  type="text"
                  value={formData.endereco}
                  onChange={e => setFormData({...formData, endereco: e.target.value})}
                  className="w-full bg-[#1a1a1a] border border-[#333] rounded-xl pl-10 pr-4 py-3 text-white focus:outline-none focus:border-[#c5a059] transition-all"
                  placeholder="Rua, número, bairro..."
                />
                <MapPin className="w-5 h-5 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-gray-400 mb-1 uppercase font-bold">WhatsApp</label>
                <div className="relative">
                  <input 
                    required
                    type="tel"
                    value={formData.telefone}
                    onChange={e => setFormData({...formData, telefone: e.target.value})}
                    className="w-full bg-[#1a1a1a] border border-[#333] rounded-xl pl-10 pr-4 py-3 text-white focus:outline-none focus:border-[#c5a059] transition-all"
                    placeholder="(69) 99999-9999"
                  />
                  <Phone className="w-5 h-5 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1 uppercase font-bold">Quantidade</label>
                <select 
                  value={formData.quantidade}
                  onChange={e => setFormData({...formData, quantidade: Number(e.target.value)})}
                  className="w-full bg-[#1a1a1a] border border-[#333] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#c5a059] transition-all"
                >
                  <option value={10}>10 Unidades</option>
                  <option value={20}>20 Unidades</option>
                  <option value={30}>30 Unidades</option>
                  <option value={50}>50 Unidades</option>
                  <option value={100}>100 Unidades</option>
                </select>
              </div>
            </div>

            {isMisto && (
              <div className="bg-[#1a1a1a] border border-[#333] p-4 rounded-xl space-y-4">
                <label className="block text-xs text-gray-400 uppercase font-bold">Selecione os Sabores (Total: {formData.quantidade})</label>
                <div className="grid grid-cols-2 gap-4">
                  {['QUEIJO', 'CARNE', 'FRANGO', 'KIBE'].map(sabor => (
                    <div key={sabor} className="flex flex-col gap-1">
                      <span className="text-[10px] text-gray-500 font-bold">{sabor}</span>
                      <input 
                        type="number"
                        min="0"
                        value={formData.sabores[sabor as keyof typeof formData.sabores]}
                        onChange={e => setFormData({
                          ...formData, 
                          sabores: { ...formData.sabores, [sabor]: Number(e.target.value) }
                        })}
                        className="w-full bg-black border border-[#333] rounded-lg px-3 py-2 text-white focus:outline-none focus:border-[#c5a059]"
                      />
                    </div>
                  ))}
                </div>
                {totalSabores !== formData.quantidade && (
                  <p className="text-red-400 text-[10px] font-bold">A soma dos sabores deve ser {formData.quantidade}</p>
                )}
              </div>
            )}

            <div>
              <label className="block text-xs text-gray-400 mb-1 uppercase font-bold">Forma de Pagamento</label>
              <div className="grid grid-cols-3 gap-2">
                {['PIX', 'DINHEIRO', 'CARTÃO'].map(metodo => (
                  <button
                    key={metodo}
                    type="button"
                    onClick={() => setFormData({...formData, forma_pagamento: metodo})}
                    className={`py-3 rounded-xl border text-xs font-bold transition-all ${
                      formData.forma_pagamento === metodo 
                        ? 'bg-[#c5a059] border-[#c5a059] text-black' 
                        : 'bg-[#1a1a1a] border-[#333] text-gray-400 hover:border-[#c5a059]/50'
                    }`}
                  >
                    {metodo}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || (isMisto && totalSabores !== formData.quantidade)}
            className="w-full bg-[#c5a059] hover:bg-[#b08e4d] disabled:opacity-50 disabled:cursor-not-allowed text-black font-bold py-4 rounded-xl transition-all shadow-xl shadow-[#c5a059]/20 flex items-center justify-center gap-2 text-lg"
          >
            {loading ? 'Processando...' : 'Confirmar Pedido via WhatsApp'}
          </button>
        </form>
      </div>
    </div>
  )
}
