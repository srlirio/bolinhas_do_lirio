'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  CircleDollarSign, 
  BarChart3, 
  Settings, 
  LogOut,
  Cookie,
  Image as ImageIcon,
  ClipboardList
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { signOut } from '@/actions/auth'

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
  { icon: ClipboardList, label: 'Pedidos', href: '/pedidos' },
  { icon: Package, label: 'Estoque', href: '/estoque' },
  { icon: ShoppingCart, label: 'Vendas', href: '/vendas' },
  { icon: CircleDollarSign, label: 'Financeiro', href: '/financeiro' },
  { icon: ImageIcon, label: 'Mídia', href: '/midia' },
  { icon: BarChart3, label: 'Relatórios', href: '/relatorios' },
  { icon: Settings, label: 'Configurações', href: '/configuracoes' },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="w-64 h-screen bg-[#111111] border-r border-[#c5a059]/10 flex flex-col fixed left-0 top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="p-2 bg-[#c5a059]/10 rounded-lg border border-[#c5a059]/20">
          <Cookie className="w-6 h-6 text-[#c5a059]" />
        </div>
        <span className="font-bold text-white text-lg tracking-tight">Bolinhas Lirio</span>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-1">
        {menuItems.map((item) => {
          const isActive = pathname.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-all group",
                isActive 
                  ? "bg-[#c5a059] text-black font-semibold shadow-[0_0_15px_rgba(197,160,89,0.3)]" 
                  : "text-gray-400 hover:bg-[#1a1a1a] hover:text-[#c5a059]"
              )}
            >
              <item.icon className={cn(
                "w-5 h-5",
                isActive ? "text-black" : "text-gray-400 group-hover:text-[#c5a059]"
              )} />
              {item.label}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 mt-auto">
        <form action={signOut}>
          <button className="flex items-center gap-3 px-4 py-3 w-full text-red-400 hover:bg-red-500/10 rounded-lg transition-all">
            <LogOut className="w-5 h-5" />
            Sair
          </button>
        </form>
      </div>
    </div>
  )
}
