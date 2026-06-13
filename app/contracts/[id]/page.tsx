import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import ClauseViewer from '@/components/ClauseViewer'
import { ClauseWithDetails } from '@/lib/types'

export default async function ContractPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const { data: contract } = await supabase
    .from('contracts')
    .select('*')
    .eq('id', id)
    .single()

  if (!contract) notFound()

  const { data: clauses } = await supabase
    .from('clauses')
    .select(`
      *,
      related_laws(*),
      case_references(*)
    `)
    .eq('contract_id', id)
    .order('order_index')

  return (
    <main className="max-w-6xl mx-auto px-8 py-10">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/contracts" className="text-sm text-gray-400 hover:text-gray-600">
          ← 契約一覧
        </Link>
        <span className="text-gray-300">/</span>
        <h1 className="text-xl font-bold">{contract.name}</h1>
      </div>
      <ClauseViewer clauses={(clauses ?? []) as ClauseWithDetails[]} />
    </main>
  )
}
