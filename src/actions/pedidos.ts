'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function registrarPedido(formData: any) {
  const { nome, endereco, telefone, tipo, quantidade, composicao, valor_total, forma_pagamento } = formData

  try {
    await prisma.pedido.create({
      data: {
        cliente: nome,
        endereco,
        telefone,
        tipo,
        quantidade,
        composicao: composicao ? JSON.stringify(composicao) : null,
        valor_total,
        forma_pagamento,
        status: 'PENDENTE'
      }
    })

    revalidatePath('/pedidos')
    return { success: true }
  } catch (error) {
    console.error('Erro ao registrar pedido:', error)
    return { success: false, error: 'Falha ao registrar pedido' }
  }
}

export async function atualizarStatusPedido(id: string, novoStatus: string) {
  try {
    await prisma.pedido.update({
      where: { id },
      data: { status: novoStatus }
    })

    revalidatePath('/pedidos')
    return { success: true }
  } catch (error) {
    console.error('Erro ao atualizar status do pedido:', error)
    return { success: false, error: 'Falha ao atualizar status' }
  }
}

export async function excluirPedido(id: string) {
  try {
    await prisma.pedido.delete({
      where: { id }
    })

    revalidatePath('/pedidos')
    return { success: true }
  } catch (error) {
    console.error('Erro ao excluir pedido:', error)
    return { success: false, error: 'Falha ao excluir pedido' }
  }
}
