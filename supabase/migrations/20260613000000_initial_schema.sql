-- 契約
CREATE TABLE contracts (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name        TEXT NOT NULL,
  description TEXT,
  created_at  TIMESTAMPTZ DEFAULT now()
);

-- 条文
CREATE TABLE clauses (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  contract_id UUID REFERENCES contracts(id) ON DELETE CASCADE NOT NULL,
  title       TEXT NOT NULL,
  content     TEXT NOT NULL,
  order_index INTEGER DEFAULT 0,
  created_at  TIMESTAMPTZ DEFAULT now()
);

-- 関連法令
CREATE TABLE related_laws (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  clause_id   UUID REFERENCES clauses(id) ON DELETE CASCADE NOT NULL,
  law_name    TEXT NOT NULL,
  article     TEXT NOT NULL,
  description TEXT,
  url         TEXT,
  created_at  TIMESTAMPTZ DEFAULT now()
);

-- 参照判例
CREATE TABLE case_references (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  clause_id   UUID REFERENCES clauses(id) ON DELETE CASCADE NOT NULL,
  case_name   TEXT NOT NULL,
  court       TEXT,
  decided_at  DATE,
  summary     TEXT,
  created_at  TIMESTAMPTZ DEFAULT now()
);

-- インデックス
CREATE INDEX idx_clauses_contract_id    ON clauses(contract_id);
CREATE INDEX idx_related_laws_clause_id ON related_laws(clause_id);
CREATE INDEX idx_case_refs_clause_id    ON case_references(clause_id);
