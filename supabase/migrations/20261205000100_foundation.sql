begin;
create table public.profiles (
 user_id uuid primary key references auth.users(id) on delete cascade,
 username text not null unique check (username ~ '^[a-z0-9_]{3,24}$'),
 created_at timestamptz not null default now(),
 suspended boolean not null default false
);
create table public.user_roles (
 user_id uuid primary key references public.profiles(user_id) on delete cascade,
 role text not null default 'player' check(role in ('player','admin'))
);
create table public.game_sessions (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references public.profiles(user_id) on delete cascade,
 name text not null default 'New Game' check(char_length(name) between 1 and 80),
 created_at timestamptz not null default now(),
 unique(id,user_id)
);
create table public.game_saves (
 session_id uuid primary key,
 user_id uuid not null,
 revision bigint not null default 1 check(revision>0),
 snapshot jsonb not null check(jsonb_typeof(snapshot)='object' and octet_length(snapshot::text)<=262144),
 saved_at timestamptz not null default now(),
 foreign key(session_id,user_id) references public.game_sessions(id,user_id) on delete cascade
);
create table public.session_leases (
 session_id uuid primary key,
 user_id uuid not null,
 holder uuid not null,
 expires_at timestamptz not null,
 foreign key(session_id,user_id) references public.game_sessions(id,user_id) on delete cascade
);
create table public.admin_audit_log (
 id bigint generated always as identity primary key,
 actor uuid references auth.users(id) on delete set null,
 action text not null,
 target uuid,
 created_at timestamptz not null default now()
);
create index game_sessions_owner_idx on public.game_sessions(user_id,created_at desc);
create index game_saves_owner_idx on public.game_saves(user_id,saved_at desc);
alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.game_sessions enable row level security;
alter table public.game_saves enable row level security;
alter table public.session_leases enable row level security;
alter table public.admin_audit_log enable row level security;
revoke all on public.profiles,public.user_roles,public.game_sessions,public.game_saves,public.session_leases,public.admin_audit_log from public,anon,authenticated;
grant select on public.profiles,public.user_roles,public.game_sessions,public.game_saves to authenticated;
create function public.is_active_player() returns boolean language sql stable security definer set search_path='' as $$
 select exists(select 1 from public.profiles where user_id=auth.uid() and not suspended);
$$;
revoke all on function public.is_active_player() from public,anon;
grant execute on function public.is_active_player() to authenticated;
create policy profile_self on public.profiles for select to authenticated using(user_id=(select auth.uid()));
create policy role_self on public.user_roles for select to authenticated using(user_id=(select auth.uid()));
create policy session_self on public.game_sessions for select to authenticated using(user_id=(select auth.uid()) and (select public.is_active_player()));
create policy save_self on public.game_saves for select to authenticated using(user_id=(select auth.uid()) and (select public.is_active_player()));
-- Auth email is an internal identity, not a recovery address. Never accept role from client metadata.
create function public.handle_new_player() returns trigger language plpgsql security definer set search_path='' as $$
declare username_value text;
begin
 username_value:=split_part(lower(new.email),'@',1);
 if new.email is null or lower(new.email) <> username_value || '@players.gatto.invalid' or username_value !~ '^[a-z0-9_]{3,24}$' then
 raise exception 'Invalid player identity';
 end if;
 if username_value='gattomaster' and coalesce(new.raw_app_meta_data->>'gatto_bootstrap','') <> 'owner' then
 raise exception 'Reserved username';
 end if;
 insert into public.profiles(user_id,username) values(new.id,username_value);
 insert into public.user_roles(user_id,role) values(new.id,'player');
 return new;
end;$$;
revoke all on function public.handle_new_player() from public,anon,authenticated;
create trigger gatto_new_player after insert on auth.users for each row execute function public.handle_new_player();
-- Serialize mutations using the session row; all writes go through RPC.
create function public.create_game_session(p_name text default 'New Game') returns uuid language plpgsql security definer set search_path='' as $$
declare sid uuid;
begin
 if not public.is_active_player() then raise exception 'Access denied'; end if;
 insert into public.game_sessions(user_id,name) values(auth.uid(),p_name) returning id into sid;
 return sid;
end;$$;
create function public.acquire_game_lease(p_session uuid,p_holder uuid) returns boolean language plpgsql security definer set search_path='' as $$
begin
 if not public.is_active_player() or p_holder is null then raise exception 'Access denied'; end if;
 perform 1 from public.game_sessions where id=p_session and user_id=auth.uid() for update;
 if not found then raise exception 'Session not found'; end if;
 insert into public.session_leases(session_id,user_id,holder,expires_at) values(p_session,auth.uid(),p_holder,clock_timestamp()+interval '90 seconds')
 on conflict(session_id) do update set holder=excluded.holder,expires_at=excluded.expires_at
 where public.session_leases.holder=p_holder or public.session_leases.expires_at<=clock_timestamp();
 return found;
end;$$;
create function public.write_game_save(p_session uuid,p_holder uuid,p_revision bigint,p_snapshot jsonb) returns bigint language plpgsql security definer set search_path='' as $$
declare next_revision bigint;
begin
 if not public.is_active_player() then raise exception 'Access denied'; end if;
 perform 1 from public.game_sessions where id=p_session and user_id=auth.uid() for update;
 if not found then raise exception 'Session not found'; end if;
 if not exists(select 1 from public.session_leases where session_id=p_session and user_id=auth.uid() and holder=p_holder and expires_at>clock_timestamp()) then raise exception 'Lease expired or held elsewhere'; end if;
 if p_revision is null or p_revision<0 or p_snapshot is null or jsonb_typeof(p_snapshot)<>'object' or octet_length(p_snapshot::text)>262144 then raise exception 'Invalid save'; end if;
 if p_revision=0 then
 insert into public.game_saves(session_id,user_id,snapshot) values(p_session,auth.uid(),p_snapshot) on conflict do nothing returning revision into next_revision;
 else
 update public.game_saves set snapshot=p_snapshot,revision=revision+1,saved_at=clock_timestamp()
 where session_id=p_session and user_id=auth.uid() and revision=p_revision returning revision into next_revision;
 end if;
 if next_revision is null then raise exception 'Save revision conflict'; end if;
 update public.session_leases set expires_at=clock_timestamp()+interval '90 seconds' where session_id=p_session;
 return next_revision;
end;$$;
create function public.release_game_lease(p_session uuid,p_holder uuid) returns void language sql security definer set search_path='' as $$
 delete from public.session_leases where session_id=p_session and user_id=auth.uid() and holder=p_holder;
$$;
revoke all on function public.create_game_session(text),public.acquire_game_lease(uuid,uuid),public.write_game_save(uuid,uuid,bigint,jsonb),public.release_game_lease(uuid,uuid) from public,anon;
grant execute on function public.create_game_session(text),public.acquire_game_lease(uuid,uuid),public.write_game_save(uuid,uuid,bigint,jsonb),public.release_game_lease(uuid,uuid) to authenticated;
commit;
