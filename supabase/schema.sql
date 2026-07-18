-- ============================================================================
-- Hipatia — Esquema de solicitudes de admision
-- ============================================================================
-- Ejecuta este script completo en Supabase: Dashboard > SQL Editor > New query
-- ============================================================================

-- Tabla principal: cada fila es un envio del formulario de contacto/admisiones
create table if not exists public.solicitudes_admision (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nombre text not null,
  email text not null,
  telefono text,
  programa text not null,
  mensaje text,
  source text default 'hipatia-web',
  estado text not null default 'nuevo'
    check (estado in ('nuevo', 'contactado', 'matriculado', 'descartado'))
);

-- Indice para ordenar/filtrar rapido por fecha y estado en el panel admin
create index if not exists solicitudes_admision_created_at_idx
  on public.solicitudes_admision (created_at desc);
create index if not exists solicitudes_admision_estado_idx
  on public.solicitudes_admision (estado);

-- ============================================================================
-- Row Level Security (RLS)
-- ============================================================================
-- El formulario publico usa la clave "anon" del sitio: solo puede INSERTAR.
-- El panel admin exige haber iniciado sesion (Supabase Auth): solo usuarios
-- autenticados pueden LEER, ACTUALIZAR o BORRAR filas.
-- ============================================================================

alter table public.solicitudes_admision enable row level security;

drop policy if exists "Cualquiera puede crear solicitudes" on public.solicitudes_admision;
create policy "Cualquiera puede crear solicitudes"
  on public.solicitudes_admision
  for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Solo autenticados pueden leer solicitudes" on public.solicitudes_admision;
create policy "Solo autenticados pueden leer solicitudes"
  on public.solicitudes_admision
  for select
  to authenticated
  using (true);

drop policy if exists "Solo autenticados pueden actualizar solicitudes" on public.solicitudes_admision;
create policy "Solo autenticados pueden actualizar solicitudes"
  on public.solicitudes_admision
  for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Solo autenticados pueden eliminar solicitudes" on public.solicitudes_admision;
create policy "Solo autenticados pueden eliminar solicitudes"
  on public.solicitudes_admision
  for delete
  to authenticated
  using (true);

-- ============================================================================
-- IMPORTANTE — usuarios administradores
-- ============================================================================
-- Esta politica trata a CUALQUIER usuario autenticado como administrador.
-- Como este colegio solo necesitara 1-2 cuentas de administracion, la forma
-- mas simple y segura de manejarlo es:
--   1. En el Dashboard de Supabase ve a Authentication > Providers > Email
--      y DESACTIVA "Allow new users to sign up" (registro publico).
--   2. Crea las cuentas de administrador manualmente en
--      Authentication > Users > Add user (con email + password).
-- Asi nadie puede crear su propia cuenta y volverse "admin" por accidente.
-- ============================================================================
