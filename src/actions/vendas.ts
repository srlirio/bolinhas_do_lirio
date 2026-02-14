'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function registrarVenda(formData: FormData) {
  const tipo = formData.get('tipo') as string // QUEIJO, CARNE, FRANGO, KIBE, MISTO
  const quantidade = parseInt(formData.get('quantidade') as string)
  const valor_total = parseFloat(formData.get('valor_total') as string)
  const forma_pagamento = formData.get('forma_pagamento') as string
  const cliente = formData.get('cliente') as string || null
  const data_venda = new Date(formData.get('data_venda') as string || new Date())
  const composicaoRaw = formData.get('composicao') as string

  // Lógica de estoque:
  const [estoque, vendasAtuais] = await Promise.all([
    prisma.estoque.findMany(),
    prisma.venda.findMany()
  ])

  // Função auxiliar para calcular saldo atual por tipo
  const getSaldo = (tipoAlvo: string) => {
    const entradas = estoque.filter(e => e.tipo === tipoAlvo).reduce((acc, e) => acc + e.quantidade, 0)
    
    const saidasDiretas = vendasAtuais.filter(v => v.tipo === tipoAlvo).reduce((acc, v) => acc + v.quantidade, 0)
    
    const saidasMistas = vendasAtuais.filter(v => v.tipo === 'MISTO' && v.composicao).reduce((acc, v) => {
      try {
        const comp = JSON.parse(v.composicao!)
        return acc + (comp[tipoAlvo] || 0)
      } catch (e) {
        // Fallback para lógica antiga de 50/50 se a composição estiver corrompida ou for antiga
        if (tipoAlvo === 'QUEIJO' || tipoAlvo === 'CARNE') {
          return acc + (v.quantidade / 2)
        }
        return acc
      }
    }, 0)

    // Lógica legada para vendas MISTAS sem composição (antigas)
    const saidasMistasAntigas = vendasAtuais.filter(v => v.tipo === 'MISTO' && !v.composicao).reduce((acc, v) => {
      if (tipoAlvo === 'QUEIJO' || tipoAlvo === 'CARNE') {
        return acc + (v.quantidade / 2)
      }
      return acc
    }, 0)

    return entradas - saidasDiretas - saidasMistas - saidasMistasAntigas
  }

  if (tipo === 'MISTO') {
    if (!composicaoRaw) throw new Error('Composição da venda mista não informada')
    
    const composicao = JSON.parse(composicaoRaw)
    for (const [sabor, qtd] of Object.entries(composicao)) {
      const saldo = getSaldo(sabor)
      if (saldo < (qtd as number)) {
        throw new Error(`Estoque insuficiente para ${sabor}: ${saldo} disponíveis`)
      }
    }

    await prisma.venda.create({
      data: {
        tipo,
        quantidade,
        composicao: composicaoRaw,
        valor_total,
        forma_pagamento,
        cliente,
        data_venda,
      },
    })
  } else {
    const saldo = getSaldo(tipo)
    if (saldo < quantidade) {
      throw new Error(`Estoque insuficiente para ${tipo}: ${saldo} disponíveis`)
    }

    await prisma.venda.create({
      data: {
        tipo,
        quantidade,
        valor_total,
        forma_pagamento,
        cliente,
        data_venda,
      },
    })
  }

  revalidatePath('/vendas')
  revalidatePath('/dashboard')
}

export async function deleteVenda(id: string) {
  await prisma.venda.delete({
    where: { id },
  })
  revalidatePath('/vendas')
  revalidatePath('/dashboard')
}
