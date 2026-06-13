import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { Contract } from '@/lib/types'

export default async function ContractsPage() {
  const supabase = await createClient()
  const { data: contracts } = await supabase
    .from('contracts')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <main className="max-w-3xl mx-auto px-8 py-10">
      <h1 className="text-2xl font-bold mb-8">契約一覧</h1>
      <div className="divide-y border rounded-lg">
        {contracts?.map((contract: Contract) => (
          <Link
            key={contract.id}
            href={`/contracts/${contract.id}`}
            className="flex items-center justify-between px-5 py-4 hover:bg-gray-50 transition-colors"
          >
            <div>
              <p className="font-semibold">{contract.name}</p>
              {contract.description && (
                <p className="text-sm text-gray-500 mt-0.5">{contract.description}</p>
              )}
            </div>
            <span className="text-gray-400 text-sm">条文を見る →</span>
          </Link>
        ))}
        {(!contracts || contracts.length === 0) && (
          <p className="px-5 py-8 text-center text-gray-400">
            契約がありません。Supabase に契約データを追加してください。
          </p>
        )}
      </div>
    </main>
  )
}
