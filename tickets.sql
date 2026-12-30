create table tickets (
  id bigint generated always as identity primary key,
  category text not null,
  urgent boolean not null default false,
  summary text not null,
  order_id text,
  created_at timestamptz not null default now()
);

alter table tickets enable row level security;
