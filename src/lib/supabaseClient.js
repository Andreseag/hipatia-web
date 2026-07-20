// Cliente de Supabase compartido para uso en el navegador (formulario publico
// y panel de administracion). Usa la clave "anon", segura para exponer en el
// cliente: los permisos reales estan controlados por las politicas de Row
// Level Security definidas en supabase/schema.sql.
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  // No lanzamos un error para no romper el build; solo avisamos en consola.
  // Copia .env.example a .env y completa tus credenciales de Supabase.
  console.warn(
    "[Supabase] Faltan PUBLIC_SUPABASE_URL o PUBLIC_SUPABASE_ANON_KEY. " +
      "Copia .env.example a .env y agrega tus credenciales del proyecto.",
  );
}

export const supabase = createClient(
  supabaseUrl || "https://placeholder.supabase.co",
  supabaseAnonKey || "placeholder-anon-key",
);

export const TABLA_SOLICITUDES = "solicitudes_admision";
export const TABLA_NOTAS = "notas_seguimiento";
export const TABLA_CAMPANAS = "campanas";
