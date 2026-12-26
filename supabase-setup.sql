-- Itty Bitty World: einmal im Supabase SQL Editor ausführen.
-- Danach: 1. Authentication > Users: eigenen Admin-Benutzer anlegen (E-Mail, Passwort)
--         2. letzte Zeile unten mit dieser E-Mail ausführen
--         3. Projekt-URL und anon/publishable Key in admin.html unter "Server" eintragen,
--            die erzeugte config.json ins Repository legen
-- Spieler haben kein Konto: nur eine zufällige Kennung mit Geheimnis. Tabellen sind für sie gesperrt,
-- sie erreichen nur die zwei Funktionen kk_melden und kk_einloesen.

create table if not exists public.kk_admins (uid uuid primary key);
create table if not exists public.kk_config (id int primary key default 1 check (id = 1), data jsonb not null default '{}', updated_at timestamptz not null default now());
insert into public.kk_config (id) values (1) on conflict do nothing;
create table if not exists public.kk_spieler (
  id uuid primary key, geheim_hash text not null, name text not null default '', stand jsonb not null default '{}',
  erstellt timestamptz not null default now(), zuletzt timestamptz not null default now(),
  fehlversuche int not null default 0, fehl_seit timestamptz not null default now()
);
create table if not exists public.kk_geschenke (
  id bigint generated always as identity primary key, spieler uuid not null references public.kk_spieler(id) on delete cascade,
  art text not null check (art in ('sterne','muenzen')), wert int not null check (wert between 1 and 9999), notiz text not null default '',
  erstellt timestamptz not null default now(), abgeholt timestamptz
);
create table if not exists public.kk_codes (
  code text primary key, art text not null check (art in ('sterne','muenzen','rabatt','tier','ort','platz')), wert text not null default '',
  notiz text not null default '', ablauf date, max int not null default 1 check (max >= 0), erstellt timestamptz not null default now()
);
create table if not exists public.kk_einloesungen (
  code text not null references public.kk_codes(code) on delete cascade, spieler uuid references public.kk_spieler(id) on delete set null,
  name text not null default '', zeit timestamptz not null default now()
);
create unique index if not exists kk_einmal on public.kk_einloesungen (code, spieler);

create or replace function public.kk_ist_admin() returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.kk_admins where uid = auth.uid()) $$;

create or replace function public.kk_melden(p_id uuid, p_geheim text, p_name text, p_stand jsonb, p_erhalten bigint[] default '{}')
returns jsonb language plpgsql security definer set search_path = '' as $$
declare h text := encode(sha256(convert_to(coalesce(p_geheim,''), 'UTF8')), 'hex');
begin
  if length(coalesce(p_geheim,'')) < 20 or octet_length(coalesce(p_stand,'{}')::text) > 4000 then raise exception 'ungültig'; end if;
  insert into public.kk_spieler (id, geheim_hash) values (p_id, h) on conflict (id) do nothing;
  update public.kk_spieler set name = left(coalesce(p_name,''), 24), stand = coalesce(p_stand,'{}'), zuletzt = now() where id = p_id and geheim_hash = h;
  if not found then raise exception 'kein Zugriff'; end if;
  update public.kk_geschenke set abgeholt = now() where spieler = p_id and abgeholt is null and id = any(coalesce(p_erhalten,'{}'));
  return jsonb_build_object(
    'config', (select data from public.kk_config where id = 1),
    'geschenke', coalesce((select jsonb_agg(jsonb_build_object('id', g.id, 'art', g.art, 'wert', g.wert) order by g.id) from public.kk_geschenke g where g.spieler = p_id and g.abgeholt is null), '[]'::jsonb));
end $$;

create or replace function public.kk_einloesen(p_id uuid, p_geheim text, p_code text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare s public.kk_spieler; c public.kk_codes; n int;
begin
  select * into s from public.kk_spieler where id = p_id and geheim_hash = encode(sha256(convert_to(coalesce(p_geheim,''), 'UTF8')), 'hex') for update;
  if not found then raise exception 'kein Zugriff'; end if;
  if s.fehl_seit < now() - interval '1 hour' then update public.kk_spieler set fehlversuche = 0, fehl_seit = now() where id = p_id; s.fehlversuche := 0; end if;
  if s.fehlversuche >= 15 then return jsonb_build_object('fehler', 'spaeter'); end if;
  select * into c from public.kk_codes where code = p_code for update;
  if not found then update public.kk_spieler set fehlversuche = fehlversuche + 1 where id = p_id; return jsonb_build_object('fehler', 'gibtsnicht'); end if;
  if c.ablauf is not null and c.ablauf < current_date then return jsonb_build_object('fehler', 'abgelaufen'); end if;
  select count(*) into n from public.kk_einloesungen where code = c.code;
  if (c.max > 0 and n >= c.max) or exists (select 1 from public.kk_einloesungen where code = c.code and spieler = p_id) then return jsonb_build_object('fehler', 'benutzt'); end if;
  insert into public.kk_einloesungen (code, spieler, name) values (c.code, p_id, s.name);
  return jsonb_build_object('art', c.art, 'wert', c.wert);
end $$;

alter table public.kk_admins enable row level security;
alter table public.kk_config enable row level security;
alter table public.kk_spieler enable row level security;
alter table public.kk_geschenke enable row level security;
alter table public.kk_codes enable row level security;
alter table public.kk_einloesungen enable row level security;
revoke all on public.kk_admins, public.kk_config, public.kk_spieler, public.kk_geschenke, public.kk_codes, public.kk_einloesungen from anon, authenticated;
grant select, update on public.kk_config to authenticated;
grant select, delete on public.kk_spieler to authenticated;
grant select, insert, delete on public.kk_geschenke, public.kk_codes to authenticated;
grant select on public.kk_einloesungen to authenticated;
do $$ declare t text; begin
  foreach t in array array['kk_config','kk_spieler','kk_geschenke','kk_codes','kk_einloesungen'] loop
    execute format('drop policy if exists "nur Admin" on public.%I', t);
    execute format('create policy "nur Admin" on public.%I for all to authenticated using (public.kk_ist_admin()) with check (public.kk_ist_admin())', t);
  end loop; end $$;
revoke all on function public.kk_melden(uuid,text,text,jsonb,bigint[]), public.kk_einloesen(uuid,text,text), public.kk_ist_admin() from public;
grant execute on function public.kk_melden(uuid,text,text,jsonb,bigint[]), public.kk_einloesen(uuid,text,text) to anon, authenticated;
grant execute on function public.kk_ist_admin() to authenticated;

-- Admin freischalten (E-Mail anpassen):
-- insert into public.kk_admins select id from auth.users where email = 'du@example.com' on conflict do nothing;
