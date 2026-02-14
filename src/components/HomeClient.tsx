'use client'

import { useState } from 'react'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { ProductSection } from '@/components/ProductSection'
import { DeliverySection } from '@/components/DeliverySection'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { OrderModal } from '@/components/OrderModal'

export default function HomeClient({ initialMedias }: { initialMedias: any[] }) {
  const [selectedProduct, setSelectedProduct] = useState<any>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleOrder = (product: any) => {
    setSelectedProduct(product)
    setIsModalOpen(true)
  }

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-[#c5a059] selection:text-black">
      <Header />
      
      <main>
        <Hero initialMedias={initialMedias} />
        <ProductSection onOrder={handleOrder} />
        <DeliverySection />
      </main>

      <footer className="py-12 px-4 border-t border-white/5 bg-black text-center">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex items-center justify-center gap-2">
            <div className="w-8 h-8 bg-[#c5a059] rounded-full flex items-center justify-center text-black font-bold">
              L
            </div>
            <span className="text-xl font-bold text-white">Bolinhas do Lirio</span>
          </div>
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Bolinhas do Lirio. Todos os direitos reservados.
            <br />
            <span className="text-xs mt-2 block opacity-50 italic">Feito com ❤️ para você.</span>
          </p>
        </div>
      </footer>

      <WhatsAppButton />
      
      <OrderModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        product={selectedProduct} 
      />
    </div>
  )
}
