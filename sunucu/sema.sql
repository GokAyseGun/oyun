-- Oyun tabloları. Hepsine yalnız uç fonksiyon (service_role) erişir. Adlar oyun_ ile başlar: ERP'nin gece yedeği bu adları atlar.
create table if not exists public.oyun_masa (
  id uuid primary key, kod text unique, izle text not null unique, konu text not null, v integer not null default 1, durum text not null default 'lobi',
  kisi jsonb not null, veri jsonb not null, olustu timestamptz not null default now(), guncel timestamptz not null default now()
);
create index if not exists oyun_masa_donus on public.oyun_masa ((veri -> 'donus' ->> 'kod')) where (veri -> 'donus' ->> 'kod') is not null;
create table if not exists public.oyun_gor (masa uuid not null references public.oyun_masa(id) on delete cascade, sira smallint not null, son bigint not null, primary key (masa, sira));
create table if not exists public.oyun_sohbet (id bigint generated always as identity primary key, masa uuid not null references public.oyun_masa(id) on delete cascade, veri jsonb not null);
create index if not exists oyun_sohbet_masa on public.oyun_sohbet (masa, id desc);
create table if not exists public.oyun_deneme (id bigint generated always as identity primary key, anahtar text not null, an bigint not null);
create index if not exists oyun_deneme_anahtar on public.oyun_deneme (anahtar, an);
create table if not exists public.oyun_sifre (id smallint primary key default 1 check (id = 1), sifre text, tuz text, kurulum text, cihaz jsonb not null default '[]');
alter table public.oyun_masa enable row level security;
alter table public.oyun_gor enable row level security;
alter table public.oyun_sohbet enable row level security;
alter table public.oyun_deneme enable row level security;
alter table public.oyun_sifre enable row level security;
revoke all on public.oyun_masa, public.oyun_gor, public.oyun_sohbet, public.oyun_deneme, public.oyun_sifre from anon, authenticated;

-- Scrabble: masada oylanıp kabul edilen kelimeler. Yalnız gg-oyun işlevi erişir.
create table if not exists public.oyun_kelime (
  kelime text primary key check (char_length(kelime) between 2 and 15),
  an timestamptz not null default now()
);
alter table public.oyun_kelime enable row level security;
revoke all on public.oyun_kelime from anon, authenticated;
grant select, insert, update, delete on public.oyun_kelime to service_role;

-- Gerçek tahtada (monopoly/masa.html) biten oyunların kaydı. ERP hesabıyla girilmişse yazılır, yoksa kayıt telefonda kalır.
create table if not exists public.monopoly_oyunlar (
  id uuid primary key,
  ekleyen uuid not null default auth.uid() references auth.users(id) on delete cascade,
  basladi timestamptz not null,
  bitti timestamptz not null,
  hamle integer not null default 0 check (hamle >= 0),
  kazanan text not null check (char_length(kazanan) <= 40),
  oyuncular jsonb not null check (jsonb_typeof(oyuncular) = 'array' and pg_column_size(oyuncular) < 20000),
  eklendi timestamptz not null default now()
);
create index if not exists monopoly_oyunlar_bitti on public.monopoly_oyunlar (bitti desc);
create index if not exists monopoly_oyunlar_ekleyen on public.monopoly_oyunlar (ekleyen);
alter table public.monopoly_oyunlar enable row level security;
revoke all on public.monopoly_oyunlar from anon, authenticated;
grant select, insert on public.monopoly_oyunlar to authenticated;
create policy uye_okur on public.monopoly_oyunlar for select to authenticated using ((select erp_uye()));
create policy uye_ekler on public.monopoly_oyunlar for insert to authenticated
  with check ((select erp_uye()) and ekleyen = (select auth.uid()));
