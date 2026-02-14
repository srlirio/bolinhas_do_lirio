'use client'

import { ProductCard } from './ProductCard'

interface ProductSectionProps {
  onOrder: (product: any) => void
}

export function ProductSection({ onOrder }: ProductSectionProps) {
  const products = [
    {
      tipo: 'QUEIJO',
      nome: 'Bolinhas de Queijo',
      description: 'Massa leve e crocante com recheio de queijo derretido.',
      preco: 10.00,
      imageUrl: 'https://images.unsplash.com/photo-1541529086526-db283c563270?q=80&w=2070&auto=format&fit=crop'
    },
    {
      tipo: 'CARNE',
      nome: 'Coxinhas de Carne',
      description: 'Recheio suculento de carne temperada com ervas finas.',
      preco: 10.00,
      imageUrl: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?q=80&w=1974&auto=format&fit=crop'
    },
    {
      tipo: 'MISTO',
      nome: 'Combo Misto',
      description: 'O melhor dos dois mundos: queijo e carne na mesma porção.',
      preco: 10.00,
      imageUrl: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=1913&auto=format&fit=crop'
    }
  ]

  return (
    <section id="produtos" className="py-24 px-4 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-white">Nossos Sabores</h2>
          <div className="h-1 w-24 bg-[#c5a059] mx-auto rounded-full" />
          <p className="text-gray-400 max-w-2xl mx-auto">
            Escolha sua opção favorita. Todas as nossas bolinhas são assadas na hora, 
            garantindo a crocância e o sabor incomparável que você já conhece.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard 
              key={product.tipo}
              title={product.nome}
              description={product.description}
              price={product.preco}
              imageUrl={product.imageUrl}
              onOrder={() => onOrder(product)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
