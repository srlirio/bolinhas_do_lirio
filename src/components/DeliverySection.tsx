import { CheckCircle2, Truck, Timer, ShieldCheck } from 'lucide-react'

export function DeliverySection() {
  const features = [
    {
      icon: <Timer className="text-[#c5a059]" size={32} />,
      title: 'Assadas na hora',
      description: 'Preparamos seu pedido assim que ele chega, garantindo frescor.'
    },
    {
      icon: <ShieldCheck className="text-[#c5a059]" size={32} />,
      title: 'Sem óleo',
      description: 'Nossas bolinhas são assadas, não fritas. Muito mais saudáveis.'
    },
    {
      icon: <CheckCircle2 className="text-[#c5a059]" size={32} />,
      title: 'Recheio bem servido',
      description: 'Não economizamos no recheio. Qualidade em cada mordida.'
    },
    {
      icon: <Truck className="text-[#c5a059]" size={32} />,
      title: 'Entregues quentinhas',
      description: 'Embalagens térmicas que mantêm a temperatura ideal.'
    }
  ]

  return (
    <section className="py-24 px-4 bg-[#0a0a0a] border-t border-[#c5a059]/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold text-white">Informações de Entrega</h2>
              <div className="h-1 w-24 bg-[#c5a059] rounded-full" />
            </div>
            
            <p className="text-gray-400 text-lg leading-relaxed">
              Trabalhamos com taxas de entrega flexíveis para garantir que você 
              receba suas bolinhas com o melhor custo-benefício.
            </p>

            <div className="bg-[#111] border border-[#c5a059]/20 p-8 rounded-3xl space-y-6 shadow-2xl shadow-[#c5a059]/5">
              <div className="flex items-start gap-4">
                <div className="bg-[#c5a059]/20 p-3 rounded-xl">
                  <Truck className="text-[#c5a059]" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">Taxas por Quantidade</h4>
                  <p className="text-gray-400 mt-1">
                    10 unidades: <span className="text-[#c5a059] font-bold">R$ 2,00 a R$ 5,00</span>
                  </p>
                  <p className="text-green-400 font-bold mt-2 flex items-center gap-2">
                    <CheckCircle2 size={16} />
                    20 e 30 unidades: TAXA GRÁTIS
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="bg-[#111] border border-white/5 p-6 rounded-2xl hover:border-[#c5a059]/30 transition-all group">
                <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h4 className="text-white font-bold mb-2">{feature.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
