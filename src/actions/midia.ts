'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function getMedias() {
  try {
    return await prisma.media.findMany({
      orderBy: { ordem: 'asc' }
    })
  } catch (error) {
    console.error('Erro ao buscar mídias:', error)
    return []
  }
}

export async function addMedia(formData: FormData) {
  const url = formData.get('url') as string
  const tipo = formData.get('tipo') as string
  const isDestaque = formData.get('isDestaque') === 'true'

  try {
    await prisma.media.create({
      data: {
        url,
        tipo,
        isDestaque,
        ordem: 0
      }
    })
    revalidatePath('/midia')
    revalidatePath('/')
    return { success: true }
  } catch (error) {
    console.error('Erro ao adicionar mídia:', error)
    return { success: false }
  }
}

export async function deleteMedia(id: string) {
  try {
    await prisma.media.delete({
      where: { id }
    })
    revalidatePath('/midia')
    revalidatePath('/')
    return { success: true }
  } catch (error) {
    console.error('Erro ao excluir mídia:', error)
    return { success: false }
  }
}

export async function toggleDestaque(id: string, currentStatus: boolean) {
  try {
    await prisma.media.update({
      where: { id },
      data: { isDestaque: !currentStatus }
    })
    revalidatePath('/midia')
    revalidatePath('/')
    return { success: true }
  } catch (error) {
    console.error('Erro ao alternar destaque:', error)
    return { success: false }
  }
}
