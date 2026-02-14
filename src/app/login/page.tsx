'use client'

import { useActionState } from 'react'
import { authenticate } from '@/actions/auth'
import { LogIn, Cookie } from 'lucide-react'

export default function LoginPage() {
  const [errorMessage, dispatch, isPending] = useActionState(
    authenticate,
    undefined
  )

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a]">
      <div className="max-w-md w-full p-8 bg-[#1a1a1a] rounded-xl shadow-2xl border border-[#c5a059]/20">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-[#c5a059]/10 rounded-full border border-[#c5a059]/30">
              <Cookie className="w-12 h-12 text-[#c5a059]" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Bolinhas do Lirio</h1>
          <p className="text-gray-400">Entre no seu painel administrativo</p>
        </div>

        <form action={dispatch} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              required
              className="w-full px-4 py-3 bg-[#262626] border border-[#333] rounded-lg text-white focus:outline-none focus:border-[#c5a059] transition-colors"
              placeholder="admin@bolinhas.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Senha
            </label>
            <input
              type="password"
              name="password"
              required
              className="w-full px-4 py-3 bg-[#262626] border border-[#333] rounded-lg text-white focus:outline-none focus:border-[#c5a059] transition-colors"
              placeholder="••••••••"
            />
          </div>

          {errorMessage && (
            <div className="bg-red-500/10 border border-red-500/50 text-red-500 text-sm p-3 rounded-lg text-center">
              {errorMessage}
            </div>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-[#c5a059] hover:bg-[#b08e4d] text-black font-bold py-3 rounded-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isPending ? (
              <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-black"></span>
            ) : (
              <>
                <LogIn className="w-5 h-5" />
                Entrar
              </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center">
          <button className="text-[#c5a059] hover:underline text-sm">
            Esqueceu sua senha?
          </button>
        </div>
      </div>
    </div>
  )
}
