'use client'

import { formatCurrency, formatDate } from '@/lib/utils'
import { FileText, Download, Table } from 'lucide-react'
import * as XLSX from 'xlsx'
import jsPDF from 'jspdf'
import 'jspdf-autotable'

export default function RelatoriosClient({ vendas, estoque, despesas }: any) {
  
  const exportToExcel = () => {
    const wb = XLSX.utils.book_new()
    
    // Aba Vendas
    const wsVendas = XLSX.utils.json_to_sheet(vendas.map((v: any) => ({
      Data: formatDate(v.data_venda),
      Produto: v.tipo,
      Quantidade: v.quantidade,
      Valor: v.valor_total,
      Pagamento: v.forma_pagamento
    })))
    XLSX.utils.book_append_sheet(wb, wsVendas, "Vendas")

    // Aba Estoque
    const wsEstoque = XLSX.utils.json_to_sheet(estoque.map((e: any) => ({
      Data: formatDate(e.data_compra),
      Tipo: e.tipo,
      Quantidade: e.quantidade,
      Valor: e.valor_pago,
      CustoUnit: e.custo_unitario
    })))
    XLSX.utils.book_append_sheet(wb, wsEstoque, "Estoque")

    XLSX.writeFile(wb, "Relatorio_Bolinhas_Lirio.xlsx")
  }

  const exportToPDF = () => {
    const doc = new jsPDF() as any
    doc.text("Relatório Geral - Bolinhas do Lirio", 14, 15)
    
    // Tabela de Vendas
    doc.autoTable({
      startY: 25,
      head: [['Data', 'Produto', 'Qtd', 'Valor', 'Pagamento']],
      body: vendas.map((v: any) => [
        formatDate(v.data_venda),
        v.tipo,
        v.quantidade,
        formatCurrency(v.valor_total),
        v.forma_pagamento
      ]),
    })

    doc.save("Relatorio_Bolinhas_Lirio.pdf")
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Relatórios</h1>
        <p className="text-gray-400">Exporte os dados do sistema para arquivos.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-[#111] border border-[#c5a059]/10 rounded-xl p-8 flex flex-col items-center text-center space-y-4">
          <div className="p-4 bg-green-500/10 rounded-full border border-green-500/20">
            <Table className="w-12 h-12 text-green-500" />
          </div>
          <h2 className="text-xl font-bold">Exportar para Excel</h2>
          <p className="text-gray-500 text-sm">Gera uma planilha (.xlsx) com abas separadas para vendas, estoque e despesas.</p>
          <button 
            onClick={exportToExcel}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all"
          >
            <Download className="w-5 h-5" />
            Baixar Excel
          </button>
        </div>

        <div className="bg-[#111] border border-[#c5a059]/10 rounded-xl p-8 flex flex-col items-center text-center space-y-4">
          <div className="p-4 bg-red-500/10 rounded-full border border-red-500/20">
            <FileText className="w-12 h-12 text-red-500" />
          </div>
          <h2 className="text-xl font-bold">Exportar para PDF</h2>
          <p className="text-gray-500 text-sm">Gera um documento formatado (.pdf) com o resumo das atividades e tabelas detalhadas.</p>
          <button 
            onClick={exportToPDF}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all"
          >
            <Download className="w-5 h-5" />
            Baixar PDF
          </button>
        </div>
      </div>
    </div>
  )
}
