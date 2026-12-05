create or replace function public.handle_new_player() returns trigger language plpgsql security definer set search_path='' as $$
declare username_value text;
begin
 username_value:=split_part(lower(new.email),'@',1);
 if new.email is null or lower(new.email) <> username_value || '@example.com' or username_value !~ '^[a-z0-9_]{3,24}$' then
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
