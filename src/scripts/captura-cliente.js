import { supabase, TABLA_SOLICITUDES } from "../lib/supabaseClient.js";

// Lee evento y capturado_por de la URL, ej:
// /captura?evento=las-colonias-2026&capturado_por=maria
const params = new URLSearchParams(window.location.search);
const evento = params.get("evento") || null;
const capturadoPor = params.get("capturado_por") || null;

const metaEl = document.getElementById("capturaMeta");
if (evento || capturadoPor) {
  const partes = [];
  if (evento) partes.push(`Evento: ${evento}`);
  if (capturadoPor) partes.push(`Registrado por: ${capturadoPor}`);
  metaEl.textContent = partes.join(" · ");
}

const form = document.getElementById("capturaForm");
const submitBtn = document.getElementById("capturaSubmitBtn");
const successEl = document.getElementById("capturaSuccess");
const errorEl = document.getElementById("capturaError");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  errorEl.classList.remove("visible");

  const nombre = document.getElementById("capturaNombre").value.trim();
  const celular = document.getElementById("capturaCelular").value.trim();
  const programa = document.getElementById("capturaPrograma").value;

  if (!nombre || !celular || !programa) return;

  submitBtn.disabled = true;

  const { error } = await supabase.from(TABLA_SOLICITUDES).insert([
    {
      nombre,
      telefono: celular,
      programa,
      source: "campo",
      evento,
      capturado_por: capturadoPor,
    },
  ]);

  submitBtn.disabled = false;

  if (error) {
    console.error("Error al guardar registro de campo:", error);
    errorEl.classList.add("visible");
    return;
  }

  form.reset();
  form.style.display = "none";
  successEl.classList.add("visible");
});
