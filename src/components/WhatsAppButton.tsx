import { MessageCircle } from 'lucide-react'

export function WhatsAppButton() {
  const phoneNumber = '556993966573' // Formato internacional
  const message = encodeURIComponent('Olá! Gostaria de fazer um pedido de Bolinhas do Lirio.')
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center group"
      title="Falar no WhatsApp"
    >
      <MessageCircle size={32} className="fill-current" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-500 whitespace-nowrap font-bold">
        Pedir Agora
      </span>
    </a>
  )
}
