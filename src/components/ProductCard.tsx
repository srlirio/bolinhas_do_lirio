import Image from 'next/image'
import { ShoppingCart } from 'lucide-react'

interface ProductCardProps {
  title: string
  description: string
  price: number
  imageUrl: string
  onOrder: () => void
}

export function ProductCard({ title, description, price, imageUrl, onOrder }: ProductCardProps) {
  return (
    <div className="bg-[#111] border border-[#c5a059]/10 rounded-2xl overflow-hidden hover:border-[#c5a059]/30 transition-all group">
      <div className="relative h-64 w-full overflow-hidden">
        <Image 
          src={imageUrl} 
          alt={title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <span className="bg-[#c5a059] text-black text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">
            Premium
          </span>
        </div>
      </div>
      
      <div className="p-6 space-y-4">
        <div>
          <h3 className="text-xl font-bold text-[#c5a059]">{title}</h3>
          <p className="text-gray-400 text-sm mt-1">{description}</p>
        </div>
        
        <div className="flex items-center justify-between pt-2">
          <div className="flex flex-col">
            <span className="text-xs text-gray-500 uppercase font-semibold">Preço</span>
            <span className="text-2xl font-bold text-white">
              {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(price)}
            </span>
          </div>
          
          <button 
            onClick={onOrder}
            className="bg-[#c5a059] hover:bg-[#b08e4d] text-black p-3 rounded-xl transition-all shadow-lg shadow-[#c5a059]/10"
            title="Adicionar ao pedido"
          >
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>
    </div>
  )
}
