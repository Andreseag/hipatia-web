import {
  supabase,
  TABLA_SOLICITUDES,
  TABLA_NOTAS,
} from "../lib/supabaseClient.js";

const ESTADOS = ["nuevo", "contactado", "matriculado", "descartado"];

const PROGRAMAS_LABEL = {
  "tecnico-electricista": "Tecnico Electricista",
  "tecnico-maquinaria-pesada": "Tecnico Laboral en Maquinaria Pesada",
  "tecnico-administrativo": "Tecnico Asistente Administrativo",
  "tecnico-contabilidad": "Tecnico Contabilidad y Finanzas",
  "tecnico-educacion-infantil": "Tecnico Laboral en Educacion Infantil",
  "tecnico-atencion-primera-infancia":
    "Tecnico en Atencion a la Primera Infancia",
  "tecnico-seguridad-ocupacional": "Tecnico Laboral en Seguridad Ocupacional",
  "curso-primeros-auxilios": "Curso Basico en Primeros Auxilios",
  "validacion-bachillerato": "Validacion de Bachillerato",
  otro: "Otro / No esta seguro",
};

// Escapa texto de usuario antes de insertarlo como HTML (evita XSS).
function escapeHtml(value) {
  const div = document.createElement("div");
  div.textContent = value ?? "";
  return div.innerHTML;
}

function formatFecha(iso) {
  const d = new Date(iso);
  return (
    d.toLocaleDateString("es-CO", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }) +
    " " +
    d.toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" })
  );
}

let solicitudes = [];
let notasCount = {}; // { [solicitud_id]: numero de notas }
let currentUserEmail = "";
let tbody, summary, searchInput, statusFilter, refreshBtn;

async function cargarSolicitudes() {
  tbody.innerHTML =
    '<tr><td colspan="8" class="admin-loading-state">Cargando solicitudes...</td></tr>';

  const { data, error } = await supabase
    .from(TABLA_SOLICITUDES)
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error al cargar solicitudes:", error);
    tbody.innerHTML =
      '<tr><td colspan="8" class="admin-empty-state">No se pudieron cargar las solicitudes. Intenta actualizar la pagina.</td></tr>';
    return;
  }

  solicitudes = data ?? [];
  await cargarConteoNotas();
  poblarFiltroEventos();
  renderStats();
  render();
}

function poblarFiltroEventos() {
  const eventoFilter = document.getElementById("eventoFilter");
  const valorActual = eventoFilter.value;
  const eventos = Array.from(
    new Set(solicitudes.map((s) => s.evento).filter(Boolean)),
  ).sort();

  eventoFilter.innerHTML =
    '<option value="todos">Todos los eventos/canales</option>' +
    '<option value="hipatia-web">Sitio web</option>' +
    eventos
      .map(
        (ev) => `<option value="${escapeHtml(ev)}">${escapeHtml(ev)}</option>`,
      )
      .join("");

  // Mantener la seleccion previa si sigue existiendo en la lista actualizada
  if ([...eventoFilter.options].some((o) => o.value === valorActual)) {
    eventoFilter.value = valorActual;
  }
}

async function cargarConteoNotas() {
  notasCount = {};
  if (solicitudes.length === 0) return;

  const ids = solicitudes.map((s) => s.id);
  const { data, error } = await supabase
    .from(TABLA_NOTAS)
    .select("solicitud_id")
    .in("solicitud_id", ids);

  if (error) {
    console.error("Error al cargar conteo de notas:", error);
    return;
  }

  (data ?? []).forEach((n) => {
    notasCount[n.solicitud_id] = (notasCount[n.solicitud_id] ?? 0) + 1;
  });
}

function renderStats() {
  const total = solicitudes.length;
  const porEstado = { nuevo: 0, contactado: 0, matriculado: 0, descartado: 0 };
  const porPrograma = {};
  const haceUnaSemana = Date.now() - 7 * 24 * 60 * 60 * 1000;
  let nuevasEstaSemana = 0;

  solicitudes.forEach((s) => {
    if (s.estado in porEstado) porEstado[s.estado]++;
    porPrograma[s.programa] = (porPrograma[s.programa] ?? 0) + 1;
    if (new Date(s.created_at).getTime() >= haceUnaSemana) nuevasEstaSemana++;
  });

  const topProgramaKey = Object.keys(porPrograma).sort(
    (a, b) => porPrograma[b] - porPrograma[a],
  )[0];
  const topPrograma = topProgramaKey
    ? (PROGRAMAS_LABEL[topProgramaKey] ?? topProgramaKey)
    : "Sin datos";
  const conversion =
    total > 0 ? Math.round((porEstado.matriculado / total) * 100) : 0;

  document.getElementById("statTotal").textContent = total;
  document.getElementById("statSemana").textContent = nuevasEstaSemana;
  document.getElementById("statNuevo").textContent = porEstado.nuevo;
  document.getElementById("statContactado").textContent = porEstado.contactado;
  document.getElementById("statMatriculado").textContent =
    porEstado.matriculado;
  document.getElementById("statConversion").textContent = `${conversion}%`;
  document.getElementById("statTopPrograma").textContent = topPrograma;
}

function render() {
  const search = searchInput.value.trim().toLowerCase();
  const estado = statusFilter.value;
  const eventoSeleccionado = document.getElementById("eventoFilter").value;

  const filtradas = solicitudes.filter((s) => {
    const coincideEstado = estado === "todos" || s.estado === estado;
    if (!coincideEstado) return false;

    const coincideEvento =
      eventoSeleccionado === "todos" ||
      (eventoSeleccionado === "hipatia-web"
        ? !s.evento
        : s.evento === eventoSeleccionado);
    if (!coincideEvento) return false;

    if (!search) return true;
    const programaLabel = (
      PROGRAMAS_LABEL[s.programa] ??
      s.programa ??
      ""
    ).toLowerCase();
    return (
      (s.nombre ?? "").toLowerCase().includes(search) ||
      (s.email ?? "").toLowerCase().includes(search) ||
      (s.evento ?? "").toLowerCase().includes(search) ||
      (s.capturado_por ?? "").toLowerCase().includes(search) ||
      programaLabel.includes(search)
    );
  });

  summary.textContent = `${filtradas.length} de ${solicitudes.length} solicitudes`;

  if (filtradas.length === 0) {
    tbody.innerHTML =
      '<tr><td colspan="8" class="admin-empty-state">No hay solicitudes que coincidan con el filtro.</td></tr>';
    return;
  }

  tbody.innerHTML = filtradas
    .map((s) => {
      const programaLabel = PROGRAMAS_LABEL[s.programa] ?? s.programa ?? "—";
      const telefono = s.telefono
        ? `<br><a href="tel:${escapeHtml(s.telefono)}">${escapeHtml(s.telefono)}</a>`
        : "";
      const email = s.email
        ? `<a href="mailto:${escapeHtml(s.email)}">${escapeHtml(s.email)}</a>`
        : "<em>Sin correo</em>";
      const mensaje = s.mensaje
        ? escapeHtml(s.mensaje)
        : "<em>Sin mensaje</em>";
      const origen = s.evento
        ? `<strong>${escapeHtml(s.evento)}</strong>${s.capturado_por ? `<br><span class="admin-cell-origen-sub">Por: ${escapeHtml(s.capturado_por)}</span>` : ""}`
        : '<span class="admin-cell-origen-sub">Sitio web</span>';

      return `
      <tr data-id="${s.id}">
        <td>${formatFecha(s.created_at)}</td>
        <td class="admin-cell-nombre">
          <strong>${escapeHtml(s.nombre)}</strong>
          ${email}${telefono}
        </td>
        <td>${escapeHtml(programaLabel)}</td>
        <td class="admin-cell-origen">${origen}</td>
        <td class="admin-cell-mensaje">${mensaje}</td>
        <td>
          <select class="admin-status-select status-${s.estado}" data-id="${s.id}">
            ${ESTADOS.map((e) => `<option value="${e}" ${e === s.estado ? "selected" : ""}>${e.charAt(0).toUpperCase() + e.slice(1)}</option>`).join("")}
          </select>
        </td>
        <td>
          <button class="admin-notes-btn${notasCount[s.id] ? " has-notes" : ""}" data-id="${s.id}" data-nombre="${escapeHtml(s.nombre)}">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8-1.06 0-2.077-.164-3.02-.465L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            Notas${notasCount[s.id] ? ` (${notasCount[s.id]})` : ""}
          </button>
        </td>
        <td>
          <button class="admin-delete-btn" data-id="${s.id}" title="Eliminar solicitud" aria-label="Eliminar solicitud">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </td>
      </tr>
    `;
    })
    .join("");

  // Listeners de cambio de estado
  tbody.querySelectorAll(".admin-status-select").forEach((select) => {
    select.addEventListener("change", async (e) => {
      const id = e.target.getAttribute("data-id");
      const nuevoEstado = e.target.value;
      const anterior = solicitudes.find((s) => s.id === id)?.estado;

      const { error } = await supabase
        .from(TABLA_SOLICITUDES)
        .update({ estado: nuevoEstado })
        .eq("id", id);

      if (error) {
        console.error("Error al actualizar estado:", error);
        e.target.value = anterior;
        alert("No se pudo actualizar el estado. Intenta de nuevo.");
        return;
      }

      const idx = solicitudes.findIndex((s) => s.id === id);
      if (idx !== -1) solicitudes[idx].estado = nuevoEstado;
      e.target.className = `admin-status-select status-${nuevoEstado}`;
      renderStats();
    });
  });

  // Listeners de borrado
  tbody.querySelectorAll(".admin-delete-btn").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      const id = e.currentTarget.getAttribute("data-id");
      if (!confirm("Eliminar esta solicitud permanentemente?")) return;

      const { error } = await supabase
        .from(TABLA_SOLICITUDES)
        .delete()
        .eq("id", id);

      if (error) {
        console.error("Error al eliminar solicitud:", error);
        alert("No se pudo eliminar la solicitud. Intenta de nuevo.");
        return;
      }

      solicitudes = solicitudes.filter((s) => s.id !== id);
      renderStats();
      render();
    });
  });

  // Listeners de notas
  tbody.querySelectorAll(".admin-notes-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const id = e.currentTarget.getAttribute("data-id");
      const nombre = e.currentTarget.getAttribute("data-nombre");
      abrirNotasModal(id, nombre);
    });
  });
}

// ---------------------------------------------------------------------------
// Modal de notas de seguimiento
// ---------------------------------------------------------------------------
let notesModal,
  notesModalSubject,
  notesList,
  notesForm,
  notesInput,
  notesSubmitBtn,
  notesModalClose;
let solicitudActualId = null;

function formatFechaNota(iso) {
  const d = new Date(iso);
  return (
    d.toLocaleDateString("es-CO", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }) +
    " " +
    d.toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" })
  );
}

async function abrirNotasModal(solicitudId, nombre) {
  solicitudActualId = solicitudId;
  notesModalSubject.textContent = nombre ? `Solicitud de ${nombre}` : "";
  notesInput.value = "";
  notesModal.classList.add("open");
  await cargarNotas(solicitudId);
}

function cerrarNotasModal() {
  notesModal.classList.remove("open");
  solicitudActualId = null;
}

async function cargarNotas(solicitudId) {
  notesList.innerHTML = '<p class="notes-empty-state">Cargando notas...</p>';

  const { data, error } = await supabase
    .from(TABLA_NOTAS)
    .select("*")
    .eq("solicitud_id", solicitudId)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error al cargar notas:", error);
    notesList.innerHTML =
      '<p class="notes-empty-state">No se pudieron cargar las notas.</p>';
    return;
  }

  const notas = data ?? [];

  if (notas.length === 0) {
    notesList.innerHTML =
      '<p class="notes-empty-state">Aun no hay notas para esta solicitud.</p>';
    return;
  }

  notesList.innerHTML = notas
    .map(
      (n) => `
    <div class="note-item" data-note-id="${n.id}">
      <div class="note-item-header">
        <span class="note-item-date">${formatFechaNota(n.created_at)}${n.autor_email ? ` · ${escapeHtml(n.autor_email)}` : ""}</span>
        <button class="note-item-delete" data-note-id="${n.id}" title="Eliminar nota">Eliminar</button>
      </div>
      <p class="note-item-text">${escapeHtml(n.nota)}</p>
    </div>
  `,
    )
    .join("");

  notesList.querySelectorAll(".note-item-delete").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      const noteId = e.currentTarget.getAttribute("data-note-id");
      if (!confirm("Eliminar esta nota?")) return;

      const { error: delError } = await supabase
        .from(TABLA_NOTAS)
        .delete()
        .eq("id", noteId);

      if (delError) {
        console.error("Error al eliminar nota:", delError);
        alert("No se pudo eliminar la nota. Intenta de nuevo.");
        return;
      }

      notasCount[solicitudActualId] = Math.max(
        (notasCount[solicitudActualId] ?? 1) - 1,
        0,
      );
      actualizarBotonNotas(solicitudActualId);
      await cargarNotas(solicitudActualId);
    });
  });
}

function actualizarBotonNotas(solicitudId) {
  const btn = tbody.querySelector(`.admin-notes-btn[data-id="${solicitudId}"]`);
  if (!btn) return;
  const count = notasCount[solicitudId] ?? 0;
  btn.classList.toggle("has-notes", count > 0);
  btn.childNodes[btn.childNodes.length - 1].textContent =
    count > 0 ? ` Notas (${count})` : " Notas";
}

function initNotesModal() {
  notesModal = document.getElementById("notesModal");
  notesModalSubject = document.getElementById("notesModalSubject");
  notesList = document.getElementById("notesList");
  notesForm = document.getElementById("notesForm");
  notesInput = document.getElementById("notesInput");
  notesSubmitBtn = document.getElementById("notesSubmitBtn");
  notesModalClose = document.getElementById("notesModalClose");

  notesModalClose.addEventListener("click", cerrarNotasModal);
  notesModal.addEventListener("click", (e) => {
    if (e.target === notesModal) cerrarNotasModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && notesModal.classList.contains("open"))
      cerrarNotasModal();
  });

  notesForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const texto = notesInput.value.trim();
    if (!texto || !solicitudActualId) return;

    notesSubmitBtn.disabled = true;

    const { error } = await supabase.from(TABLA_NOTAS).insert([
      {
        solicitud_id: solicitudActualId,
        nota: texto,
        autor_email: currentUserEmail || null,
      },
    ]);

    notesSubmitBtn.disabled = false;

    if (error) {
      console.error("Error al guardar la nota:", error);
      alert("No se pudo guardar la nota. Intenta de nuevo.");
      return;
    }

    notasCount[solicitudActualId] = (notasCount[solicitudActualId] ?? 0) + 1;
    actualizarBotonNotas(solicitudActualId);
    notesInput.value = "";
    await cargarNotas(solicitudActualId);
  });
}

// ---------------------------------------------------------------------------
// Guard de autenticacion + arranque del dashboard.
//
// Importante: NO redirigimos basandonos en "si la sesion parece nula" en
// cada evento de onAuthStateChange. Ese evento se dispara de inmediato al
// suscribirse (con event = 'INITIAL_SESSION'), y justo en ese primer
// disparo la sesion a veces todavia no termino de recuperarse del
// almacenamiento — llega como null por un instante aunque SI hay una sesion
// valida. Redirigir en ese momento provoca un rebote infinito entre
// /admin/login y /admin/dashboard (login encuentra la sesion ya hidratada y
// te manda de vuelta, el dashboard vuelve a "verla nula" y te regresa...).
//
// Por eso: el guard inicial usa getSession() una sola vez con un `return`
// que detiene el resto del script si no hay sesion, y el listener solo
// reacciona al evento explicito 'SIGNED_OUT' (cierre de sesion real), nunca
// a una lectura momentaneamente vacia.
// ---------------------------------------------------------------------------
async function init() {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    window.location.replace("/admin/login");
    return;
  }

  document.getElementById("adminUserEmail").textContent =
    session.user?.email ?? "";
  currentUserEmail = session.user?.email ?? "";

  supabase.auth.onAuthStateChange((event) => {
    if (event === "SIGNED_OUT") {
      window.location.replace("/admin/login");
    }
  });

  document.getElementById("logoutBtn").addEventListener("click", async () => {
    await supabase.auth.signOut();
    window.location.href = "/admin/login";
  });

  tbody = document.getElementById("solicitudesBody");
  summary = document.getElementById("resultsSummary");
  searchInput = document.getElementById("searchInput");
  statusFilter = document.getElementById("statusFilter");
  refreshBtn = document.getElementById("refreshBtn");

  searchInput.addEventListener("input", render);
  statusFilter.addEventListener("change", render);
  document.getElementById("eventoFilter").addEventListener("change", render);
  refreshBtn.addEventListener("click", cargarSolicitudes);

  initNotesModal();
  cargarSolicitudes();
}

init();
