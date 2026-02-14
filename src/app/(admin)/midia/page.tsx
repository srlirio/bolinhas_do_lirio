'use client'

import { useState, useEffect } from 'react'
import { Upload, Trash2, Star, Play, Image as ImageIcon, Plus, Loader2 } from 'lucide-react'
import { getMedias, addMedia, deleteMedia, toggleDestaque } from '@/actions/midia'

export default function MidiaPage() {
  const [loading, setLoading] = useState(false)
  const [midias, setMidias] = useState<any[]>([])
  const [isUploading, setIsUploading] = useState(false)

  useEffect(() => {
    fetchMedias()
  }, [])

  const fetchMedias = async () => {
    const data = await getMedias()
    setMidias(data)
  }

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    setIsUploading(true)
    
    // Simulação de upload (já que não temos um storage real configurado)
    // Em um cenário real, você faria upload para S3, Cloudinary, etc.
    // Aqui vamos apenas pedir a URL para o usuário para fins de teste
    const url = prompt('Como não temos upload real configurado, insira a URL da imagem ou vídeo:')
    
    if (url) {
      const tipo = url.match(/\.(mp4|webm|ogg)$/i) ? 'VIDEO' : 'FOTO'
      const formData = new FormData()
      formData.append('url', url)
      formData.append('tipo', tipo)
      formData.append('isDestaque', 'false')
      
      const result = await addMedia(formData)
      if (result.success) {
        fetchMedias()
      } else {
        alert('Erro ao salvar mídia.')
      }
    }
    
    setIsUploading(false)
  }

  const handleDelete = async (id: string) => {
    if (confirm('Tem certeza que deseja excluir esta mídia?')) {
      const result = await deleteMedia(id)
      if (result.success) {
        fetchMedias()
      }
    }
  }

  const handleToggleDestaque = async (id: string, current: boolean) => {
    const result = await toggleDestaque(id, current)
    if (result.success) {
      fetchMedias()
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Mídia</h1>
          <p className="text-gray-400 text-sm">Gerencie as fotos e vídeos exibidos na página inicial.</p>
        </div>

        <label className="bg-[#c5a059] hover:bg-[#b08e4d] text-black font-bold px-6 py-3 rounded-xl transition-all flex items-center gap-2 cursor-pointer shadow-xl shadow-[#c5a059]/10">
          {isUploading ? <Loader2 className="animate-spin" size={20} /> : <Upload size={20} />}
          {isUploading ? 'Processando...' : 'Subir Mídia'}
          <input type="file" className="hidden" multiple accept="image/*,video/*" onChange={handleUpload} disabled={isUploading} />
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {/* Card de Adicionar Rápido */}
        <label className="border-2 border-dashed border-[#c5a059]/20 rounded-2xl flex flex-col items-center justify-center p-8 hover:border-[#c5a059]/50 hover:bg-[#c5a059]/5 transition-all cursor-pointer group">
          <div className="bg-[#c5a059]/10 p-4 rounded-full mb-4 group-hover:scale-110 transition-transform">
            <Plus className="text-[#c5a059] w-8 h-8" />
          </div>
          <p className="text-gray-400 font-bold text-sm">Adicionar Novo</p>
          <input type="file" className="hidden" multiple accept="image/*,video/*" onChange={handleUpload} disabled={isUploading} />
        </label>

        {midias.map((midia) => (
          <div key={midia.id} className="relative aspect-square bg-[#111] border border-[#c5a059]/10 rounded-2xl overflow-hidden group">
            {midia.tipo === 'VIDEO' ? (
              <video src={midia.url} className="h-full w-full object-cover" />
            ) : (
              <img src={midia.url} alt="" className="h-full w-full object-cover" />
            )}
            
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-4">
              <div className="flex justify-end gap-2">
                <button 
                  onClick={() => handleToggleDestaque(midia.id, midia.isDestaque)}
                  className={`p-2 rounded-lg transition-all ${midia.isDestaque ? 'bg-[#c5a059] text-black' : 'bg-white/10 hover:bg-white/20 text-white'}`}
                  title={midia.isDestaque ? "Remover Destaque" : "Definir como Destaque"}
                >
                  <Star size={18} fill={midia.isDestaque ? "currentColor" : "none"} />
                </button>
                <button 
                  onClick={() => handleDelete(midia.id)}
                  className="p-2 bg-red-500/10 hover:bg-red-500/20 rounded-lg text-red-500 transition-all" 
                  title="Excluir"
                >
                  <Trash2 size={18} />
                </button>
              </div>

              <div className="space-y-1">
                <p className="text-xs text-white font-bold truncate">{midia.url.split('/').pop()}</p>
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold uppercase ${midia.tipo === 'VIDEO' ? 'bg-blue-500 text-white' : 'bg-[#c5a059] text-black'}`}>
                    {midia.tipo}
                  </span>
                  {midia.isDestaque && (
                    <span className="text-[10px] text-gray-400">Destaque</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
