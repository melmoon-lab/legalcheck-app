'use client'

import { useState } from 'react'
import { ClauseWithDetails } from '@/lib/types'

export default function ClauseViewer({ clauses }: { clauses: ClauseWithDetails[] }) {
  const [selectedId, setSelectedId] = useState<string | null>(clauses[0]?.id ?? null)
  const selected = clauses.find((c) => c.id === selectedId)

  if (clauses.length === 0) {
    return (
      <p className="text-center py-16 text-gray-400">
        この契約の条文がありません。
      </p>
    )
  }

  return (
    <div className="flex gap-6" style={{ height: 'calc(100vh - 14rem)' }}>
      {/* 左パネル: 条文リスト */}
      <div className="w-64 flex-shrink-0 overflow-y-auto border rounded-lg">
        {clauses.map((clause) => (
          <button
            key={clause.id}
            onClick={() => setSelectedId(clause.id)}
            className={`w-full text-left px-4 py-3 border-b last:border-b-0 transition-colors hover:bg-gray-50 ${
              selectedId === clause.id
                ? 'bg-blue-50 border-l-2 border-l-blue-500 font-semibold'
                : ''
            }`}
          >
            <span className="text-sm">{clause.title}</span>
          </button>
        ))}
      </div>

      {/* 右パネル: 条文詳細 */}
      <div className="flex-1 overflow-y-auto">
        {selected ? (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-bold mb-2">{selected.title}</h2>
              <div className="bg-gray-50 rounded-lg p-4 text-gray-700 leading-relaxed whitespace-pre-wrap text-sm">
                {selected.content}
              </div>
            </div>

            {selected.related_laws.length > 0 && (
              <section>
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
                  関連法令
                </h3>
                <ul className="space-y-2">
                  {selected.related_laws.map((law) => (
                    <li key={law.id} className="border rounded-lg p-3">
                      <p className="font-medium text-sm">
                        {law.law_name}　{law.article}
                      </p>
                      {law.description && (
                        <p className="text-gray-600 text-xs mt-1">{law.description}</p>
                      )}
                      {law.url && (
                        <a
                          href={law.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-500 text-xs hover:underline mt-1 inline-block"
                        >
                          e-Gov で確認 →
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {selected.case_references.length > 0 && (
              <section>
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
                  参照判例
                </h3>
                <ul className="space-y-2">
                  {selected.case_references.map((ref) => (
                    <li key={ref.id} className="border rounded-lg p-3">
                      <p className="font-medium text-sm">{ref.case_name}</p>
                      {(ref.court || ref.decided_at) && (
                        <p className="text-gray-400 text-xs mt-0.5">
                          {[ref.court, ref.decided_at].filter(Boolean).join(' · ')}
                        </p>
                      )}
                      {ref.summary && (
                        <p className="text-gray-600 text-xs mt-1 leading-relaxed">
                          {ref.summary}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {selected.related_laws.length === 0 && selected.case_references.length === 0 && (
              <p className="text-gray-400 text-sm">関連法令・参照判例はありません。</p>
            )}
          </div>
        ) : (
          <p className="text-gray-400 text-sm">条文を選択してください。</p>
        )}
      </div>
    </div>
  )
}
