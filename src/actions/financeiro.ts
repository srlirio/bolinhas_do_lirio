'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function addDespesa(formData: FormData) {
  const descricao = formData.get('descricao') as string
  const valor = parseFloat(formData.get('valor') as string)
  const categoria = formData.get('categoria') as string
  const data = new Date(formData.get('data') as string || new Date())

  await prisma.despesa.create({
    data: {
      descricao,
      valor,
      categoria,
      data,
    },
  })

  revalidatePath('/financeiro')
  revalidatePath('/dashboard')
}

export async function deleteDespesa(id: string) {
  await prisma.despesa.delete({
    where: { id },
  })
  revalidatePath('/financeiro')
  revalidatePath('/dashboard')
}
