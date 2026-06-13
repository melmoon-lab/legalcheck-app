export type Contract = {
  id: string
  name: string
  description: string | null
  created_at: string
}

export type Clause = {
  id: string
  contract_id: string
  title: string
  content: string
  order_index: number
  created_at: string
}

export type RelatedLaw = {
  id: string
  clause_id: string
  law_name: string
  article: string
  description: string | null
  url: string | null
  created_at: string
}

export type CaseReference = {
  id: string
  clause_id: string
  case_name: string
  court: string | null
  decided_at: string | null
  summary: string | null
  created_at: string
}

export type ClauseWithDetails = Clause & {
  related_laws: RelatedLaw[]
  case_references: CaseReference[]
}
