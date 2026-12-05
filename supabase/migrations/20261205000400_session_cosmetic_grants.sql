create table public.session_cosmetic_grants (session_id uuid primary key, user_id uuid not null, granted_at timestamptz not null default now(), foreign key(session_id,user_id) references public.game_sessions(id,user_id) on delete cascade);
alter table public.session_cosmetic_grants enable row level security;
revoke all on public.session_cosmetic_grants from public,anon,authenticated;
grant select on public.session_cosmetic_grants to authenticated;
create policy cosmetic_grant_self on public.session_cosmetic_grants for select to authenticated using(user_id=(select auth.uid()) and (select public.is_active_player()));
