create extension if not exists vector with schema extensions;

create table documents (
  id bigint generated always as identity primary key,
  title text not null,
  file_hash text not null unique,
  status text not null default 'processing' check (status in ('processing', 'ready', 'failed')),
  created_at timestamptz not null default now()
);

create table chunks (
  id bigint generated always as identity primary key,
  document_id bigint not null references documents (id) on delete cascade,
  page int not null,
  content text not null,
  embedding extensions.vector(768) not null
);

create index chunks_embedding on chunks using hnsw (embedding extensions.vector_cosine_ops);
create index chunks_document on chunks (document_id);

alter table documents enable row level security;
alter table chunks enable row level security;
