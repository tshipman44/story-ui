create table public.styles_playtest (
 id uuid primary key, player uuid not null, session_id uuid not null,
 happened timestamptz not null, received timestamptz not null default now(),
 chapter smallint not null check (chapter between 1 and 13),
 part smallint not null check (part between 1 and 9),
 kind text not null, detail jsonb not null default '{}'::jsonb
);
alter table public.styles_playtest enable row level security;
revoke all on public.styles_playtest from public, anon, authenticated;
grant select,insert,delete on public.styles_playtest to service_role;
create index styles_playtest_time on public.styles_playtest(happened,id);
create index styles_playtest_player on public.styles_playtest(player,happened);
create index styles_playtest_sessions on public.styles_playtest(session_id,happened);
