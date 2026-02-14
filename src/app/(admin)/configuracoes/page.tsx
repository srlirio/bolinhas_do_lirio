'use client'

import { useState } from 'react'
import { Plus, Settings, User, Mail, Lock } from 'lucide-react'

export default function ConfiguracoesPage() {
  const [loading, setLoading] = useState(false)

  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h1 className="text-3xl font-bold">Configurações</h1>
        <p className="text-gray-400">Gerencie sua conta e preferências do sistema.</p>
      </div>

      <div className="bg-[#111] border border-[#c5a059]/10 rounded-xl overflow-hidden">
        <div className="p-6 border-b border-[#c5a059]/10 bg-[#1a1a1a]">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <User className="w-5 h-5 text-[#c5a059]" />
            Perfil do Administrador
          </h2>
        </div>
        
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs text-gray-400 mb-1 uppercase font-semibold">Nome</label>
              <div className="relative">
                <input 
                  type="text" 
                  defaultValue="Administrador"
                  className="w-full bg-[#1a1a1a] border border-[#333] rounded-lg pl-10 pr-4 py-2 text-white focus:outline-none focus:border-[#c5a059]" 
                />
                <User className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1 uppercase font-semibold">Email</label>
              <div className="relative">
                <input 
                  type="email" 
                  defaultValue="admin@bolinhas.com"
                  className="w-full bg-[#1a1a1a] border border-[#333] rounded-lg pl-10 pr-4 py-2 text-white focus:outline-none focus:border-[#c5a059]" 
                />
                <Mail className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs text-gray-400 mb-1 uppercase font-semibold">Nova Senha (deixe em branco para manter)</label>
            <div className="relative">
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full bg-[#1a1a1a] border border-[#333] rounded-lg pl-10 pr-4 py-2 text-white focus:outline-none focus:border-[#c5a059]" 
              />
              <Lock className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div className="pt-4">
            <button 
              className="bg-[#c5a059] hover:bg-[#b08e4d] text-black font-bold px-6 py-2 rounded-lg transition-all flex items-center gap-2"
              onClick={() => {
                alert('Funcionalidade de atualização de perfil em desenvolvimento!')
              }}
            >
              Salvar Alterações
            </button>
          </div>
        </div>
      </div>

      <div className="bg-[#111] border border-[#c5a059]/10 rounded-xl overflow-hidden">
        <div className="p-6 border-b border-[#c5a059]/10 bg-[#1a1a1a]">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Settings className="w-5 h-5 text-[#c5a059]" />
            Preços e Site
          </h2>
        </div>
        
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs text-gray-400 mb-1 uppercase font-semibold">Preço 10 Unidades</label>
              <input type="number" defaultValue="10.00" className="w-full bg-[#1a1a1a] border border-[#333] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#c5a059]" />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1 uppercase font-semibold">Preço 20 Unidades</label>
              <input type="number" defaultValue="20.00" className="w-full bg-[#1a1a1a] border border-[#333] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#c5a059]" />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1 uppercase font-semibold">Preço 30 Unidades</label>
              <input type="number" defaultValue="30.00" className="w-full bg-[#1a1a1a] border border-[#333] rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#c5a059]" />
            </div>
          </div>

          <div className="pt-4">
            <button className="bg-[#c5a059] hover:bg-[#b08e4d] text-black font-bold px-6 py-2 rounded-lg transition-all">
              Atualizar Preços
            </button>
          </div>
        </div>
      </div>

      <div className="bg-[#111] border border-red-500/10 rounded-xl overflow-hidden">
        <div className="p-6 border-b border-red-500/10 bg-red-500/5">
          <h2 className="text-xl font-bold text-red-500">Zona de Perigo</h2>
        </div>
        <div className="p-6">
          <p className="text-gray-400 text-sm mb-4">Ações irreversíveis para o sistema.</p>
          <button className="text-red-500 border border-red-500/20 hover:bg-red-500/10 px-4 py-2 rounded-lg transition-all text-sm font-bold">
            Limpar Todo o Banco de Dados
          </button>
        </div>
      </div>
    </div>
  )
}
