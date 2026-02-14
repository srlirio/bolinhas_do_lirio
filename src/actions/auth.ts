'use server'

import { prisma } from '@/lib/prisma'
import { login, logout } from '@/lib/auth'
import bcrypt from 'bcryptjs'
import { redirect } from 'next/navigation'

export async function authenticate(prevState: string | undefined, formData: FormData) {
  try {
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    if (!email || !password) {
      return 'Email e senha são obrigatórios'
    }

    const user = await prisma.user.findUnique({
      where: { email },
    })

    if (!user) {
      return 'Credenciais inválidas'
    }

    const passwordMatch = await bcrypt.compare(password, user.senha_hash)

    if (!passwordMatch) {
      return 'Credenciais inválidas'
    }

    await login({ id: user.id, email: user.email, nome: user.nome })
    
  } catch (error) {
    console.error(error)
    return 'Ocorreu um erro inesperado'
  }

  redirect('/dashboard')
}

export async function signOut() {
  await logout()
  redirect('/login')
}
