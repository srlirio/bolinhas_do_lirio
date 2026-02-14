'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function addEstoque(formData: FormData) {
  const tipo = formData.get('tipo') as string
  const quantidade = parseInt(formData.get('quantidade') as string)
  const valor_pago = parseFloat(formData.get('valor_pago') as string)
  const data_compra = new Date(formData.get('data_compra') as string || new Date())

  const custo_unitario = valor_pago / quantidade

  await prisma.estoque.create({
    data: {
      tipo,
      quantidade,
      valor_pago,
      custo_unitario,
      data_compra,
    },
  })

  revalidatePath('/estoque')
}

export async function deleteEstoque(id: string) {
  await prisma.estoque.delete({
    where: { id },
  })
  revalidatePath('/estoque')
}

export async function updateEstoque(id: string, formData: FormData) {
  const tipo = formData.get('tipo') as string
  const quantidade = parseInt(formData.get('quantidade') as string)
  const valor_pago = parseFloat(formData.get('valor_pago') as string)
  
  const custo_unitario = valor_pago / quantidade

  await prisma.estoque.update({
    where: { id },
    data: {
      tipo,
      quantidade,
      valor_pago,
      custo_unitario,
    },
  })

  revalidatePath('/estoque')
}
