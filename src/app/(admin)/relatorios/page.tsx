import { prisma } from '@/lib/prisma'
import RelatoriosClient from '@/components/RelatoriosClient'

export default async function RelatoriosPage() {
  const [vendas, estoque, despesas] = await Promise.all([
    prisma.venda.findMany({ orderBy: { data_venda: 'desc' } }),
    prisma.estoque.findMany({ orderBy: { data_compra: 'desc' } }),
    prisma.despesa.findMany({ orderBy: { data: 'desc' } })
  ])

  return (
    <RelatoriosClient 
      vendas={vendas} 
      estoque={estoque} 
      despesas={despesas} 
    />
  )
}
