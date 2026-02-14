'use client'

import { ChevronRight } from 'lucide-react'
import { useState, useEffect } from 'react'

interface Media {
  id: string
  url: string
  tipo: string
  isDestaque: boolean
}

interface HeroProps {
  initialMedias?: Media[]
}

export function Hero({ initialMedias = [] }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0)
  
  // Se não houver mídias no banco, usamos as mídias padrão
  const defaultSlides = [
    {
      tipo: 'VIDEO',
      url: 'https://assets.mixkit.co/videos/preview/mixkit-frying-food-in-a-pan-4667-large.mp4',
      title: 'Assadas na hora, crocantes e sequinhas',
      subtitle: 'A melhor bolinha da região, agora na sua casa.'
    },
    {
      tipo: 'FOTO',
      url: 'https://images.unsplash.com/photo-1541529086526-db283c563270?q=80&w=2070&auto=format&fit=crop',
      title: 'Qualidade que você sente no sabor',
      subtitle: 'Ingredientes selecionados para o melhor recheio.'
    }
  ]

  const slides = initialMedias.length > 0 
    ? initialMedias.map(m => ({
        tipo: m.tipo,
        url: m.url,
        title: m.tipo === 'VIDEO' ? 'Assadas na hora, crocantes e sequinhas' : 'Qualidade que você sente no sabor',
        subtitle: m.tipo === 'VIDEO' ? 'A melhor bolinha da região, agora na sua casa.' : 'Ingredientes selecionados para o melhor recheio.'
      }))
    : defaultSlides

  useEffect(() => {
    if (slides.length <= 1) return
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 8000)
    return () => clearInterval(timer)
  }, [slides.length])

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      {/* Background Slides */}
      <div className="absolute inset-0 z-0">
        {slides.map((slide, index) => (
          <div 
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}
          >
            {slide.tipo === 'VIDEO' ? (
              <video 
                autoPlay 
                muted 
                loop 
                playsInline
                className="h-full w-full object-cover opacity-60"
                key={slide.url} // Força recarregamento do vídeo se a URL mudar
              >
                <source src={slide.url} type="video/mp4" />
              </video>
            ) : (
              <div 
                className="h-full w-full bg-cover bg-center opacity-60"
                style={{ backgroundImage: `url(${slide.url})` }}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 max-w-5xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
          <span className="bg-gradient-to-r from-[#c5a059] via-[#e8c68a] to-[#c5a059] bg-clip-text text-transparent">
            Bolinhas do Lirio
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-2xl font-light">
          {slides[currentSlide]?.title} ✨
          <br />
          <span className="text-sm md:text-lg text-[#c5a059]/80 uppercase tracking-[0.2em] font-semibold mt-4 block">
            {slides[currentSlide]?.subtitle}
          </span>
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            onClick={() => document.getElementById('produtos')?.scrollIntoView({ behavior: 'smooth' })}
            className="group bg-[#c5a059] hover:bg-[#b08e4d] text-black font-bold px-8 py-4 rounded-full transition-all flex items-center justify-center gap-2 text-lg shadow-xl shadow-[#c5a059]/20"
          >
            👉 Fazer Pedido
            <ChevronRight className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Slide Indicators */}
      {slides.length > 1 && (
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-3">
          {slides.map((_, index) => (
            <button 
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-1.5 transition-all duration-500 rounded-full ${index === currentSlide ? 'w-12 bg-[#c5a059]' : 'w-3 bg-white/30'}`}
            />
          ))}
        </div>
      )}
    </section>
  )
}
