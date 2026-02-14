'use client'

import { useState, useEffect } from 'react'
import { Plus } from 'lucide-react'
import { registrarVenda } from '@/actions/vendas'

const SABORES = ['QUEIJO', 'CARNE', 'FRANGO', 'KIBE']

export function VendaForm() {
  const [tipo, setTipo] = useState('QUEIJO')
  const [quantidade, setQuantidade] = useState(0)
  const [composicao, setComposicao] = useState<Record<string, number>>({})

  // Quando o tipo muda para MISTO, inicializa a composição se estiver vazia
  useEffect(() => {
    if (tipo === 'MISTO' && Object.keys(composicao).length === 0) {
      setComposicao({ QUEIJO: 0, CARNE: 0, FRANGO: 0, KIBE: 0 })
    }
  }, [tipo, composicao])

  const handleComposicaoChange = (sabor: string, valor: number) => {
    const newComposicao = { ...composicao, [sabor]: valor }
    setComposicao(newComposicao)
    
    // Atualiza a quantidade total baseada na soma da composição
    const total = Object.values(newComposicao).reduce((acc, curr) => acc + curr, 0)
    setQuantidade(total)
  }

  return (
    <form action={registrarVenda} className="flex flex-col gap-4 bg-[#1a1a1a] p-6 rounded-xl border border-[#c5a059]/10">
      <div className="flex flex-wrap gap-4 items-end">
        <div>
          <label className="block text-xs text-gray-400 mb-1 uppercase font-semibold">Produto</label>
          <select 
            name="tipo" 
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
            className="bg-[#262626] border border-[#333] rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-[#c5a059] min-w-[120px]"
          >
            <option value="QUEIJO">Queijo</option>
            <option value="CARNE">Carne</option>
            <option value="FRANGO">Frango</option>
            <option value="KIBE">Kibe</option>
            <option value="MISTO">Misto</option>
          </select>
        </div>

        {tipo !== 'MISTO' && (
          <div>
            <label className="block text-xs text-gray-400 mb-1 uppercase font-semibold">Qtd</label>
            <input 
              name="quantidade" 
              type="number" 
              required 
              value={quantidade}
              onChange={(e) => setQuantidade(parseInt(e.target.value) || 0)}
              className="bg-[#262626] border border-[#333] rounded px-3 py-2 text-sm text-white w-20 focus:outline-none focus:border-[#c5a059]" 
            />
          </div>
        )}

        <div>
          <label className="block text-xs text-gray-400 mb-1 uppercase font-semibold">Valor Total</label>
          <input name="valor_total" type="number" step="0.01" required className="bg-[#262626] border border-[#333] rounded px-3 py-2 text-sm text-white w-28 focus:outline-none focus:border-[#c5a059]" />
        </div>

        <div>
          <label className="block text-xs text-gray-400 mb-1 uppercase font-semibold">Cliente</label>
          <input name="cliente" type="text" placeholder="Opcional" className="bg-[#262626] border border-[#333] rounded px-3 py-2 text-sm text-white w-40 focus:outline-none focus:border-[#c5a059]" />
        </div>

        <div>
          <label className="block text-xs text-gray-400 mb-1 uppercase font-semibold">Pagamento</label>
          <select name="forma_pagamento" className="bg-[#262626] border border-[#333] rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-[#c5a059]">
            <option value="PIX">Pix</option>
            <option value="DINHEIRO">Dinheiro</option>
            <option value="CARTAO">Cartão</option>
          </select>
        </div>

        <button type="submit" className="bg-[#c5a059] hover:bg-[#b08e4d] text-black font-bold px-6 py-2 rounded-lg flex items-center gap-2 transition-all ml-auto">
          <Plus className="w-4 h-4" />
          Registrar Venda
        </button>
      </div>

      {tipo === 'MISTO' && (
        <div className="mt-4 p-4 bg-black/20 rounded-lg border border-white/5">
          <p className="text-sm font-bold text-[#c5a059] mb-4 uppercase tracking-wider">Composição da Venda Mista</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {SABORES.map(sabor => (
              <div key={sabor}>
                <label className="block text-[10px] text-gray-500 mb-1 uppercase font-bold">{sabor}</label>
                <input 
                  type="number" 
                  min="0"
                  value={composicao[sabor] || 0}
                  onChange={(e) => handleComposicaoChange(sabor, parseInt(e.target.value) || 0)}
                  className="w-full bg-[#262626] border border-[#333] rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-[#c5a059]"
                />
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center">
            <span className="text-xs text-gray-400">Total de unidades:</span>
            <span className="text-xl font-bold text-white">{quantidade}</span>
            <input type="hidden" name="quantidade" value={quantidade} />
            <input type="hidden" name="composicao" value={JSON.stringify(composicao)} />
          </div>
        </div>
      )}
    </form>
  )
}
