import Link from 'next/link'
import { Lock } from 'lucide-react'

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-[#c5a059]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-[#c5a059] rounded-full flex items-center justify-center text-black font-bold text-xl">
            L
          </div>
          <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-[#c5a059] to-[#e8c68a] bg-clip-text text-transparent">
            Bolinhas do Lirio
          </span>
        </Link>

        <Link 
          href="/login" 
          className="p-2 text-[#c5a059] hover:bg-[#c5a059]/10 rounded-full transition-colors"
          title="Acesso Administrativo"
        >
          <Lock size={20} />
        </Link>
      </div>
    </header>
  )
}
