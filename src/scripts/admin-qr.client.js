import { supabase, TABLA_CAMPANAS } from "../lib/supabaseClient.js";
import QRCode from "qrcode";

let currentUserEmail = "";

// Guard de autenticacion — mismo patron que admin-dashboard.client.js:
// solo reacciona al evento explicito 'SIGNED_OUT', nunca a una lectura
// momentaneamente vacia de getSession(), para evitar el rebote infinito
// entre /admin/login y esta pagina.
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

  setupQrForm();
}

// Convierte texto libre a un slug simple (sin tildes, espacios -> guiones)
// para que quede prolijo en la URL.
function slugify(texto) {
  return texto
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function escapeHtml(value) {
  const div = document.createElement("div");
  div.textContent = value ?? "";
  return div.innerHTML;
}

function construirUrl(evento, capturador) {
  return `${window.location.origin}/captura?evento=${encodeURIComponent(evento)}&capturado_por=${encodeURIComponent(capturador)}`;
}

function formatFecha(iso) {
  return new Date(iso).toLocaleDateString("es-CO", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function setupQrForm() {
  const form = document.getElementById("qrForm");
  const qrResult = document.getElementById("qrResult");
  const qrCanvas = document.getElementById("qrCanvas");
  const qrLinkInput = document.getElementById("qrLinkInput");
  const qrCopyBtn = document.getElementById("qrCopyBtn");
  const qrDownloadBtn = document.getElementById("qrDownloadBtn");
  const qrHistoryList = document.getElementById("qrHistoryList");

  let campanas = [];

  async function cargarCampanas() {
    qrHistoryList.innerHTML =
      '<li class="qr-history-loading">Cargando campañas guardadas...</li>';

    const { data, error } = await supabase
      .from(TABLA_CAMPANAS)
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error al cargar campañas:", error);
      qrHistoryList.innerHTML =
        '<li class="qr-history-loading">No se pudieron cargar las campañas guardadas.</li>';
      return;
    }

    campanas = data ?? [];
    renderHistorial();
  }

  function renderHistorial() {
    if (campanas.length === 0) {
      qrHistoryList.innerHTML =
        '<li class="qr-history-loading">Aun no has generado ninguna campaña.</li>';
      return;
    }

    qrHistoryList.innerHTML = campanas
      .map(
        (c) => `
      <li data-id="${c.id}">
        <span><strong>${escapeHtml(c.evento)}</strong> · ${escapeHtml(c.capturado_por)}
          <span class="qr-history-date">(${formatFecha(c.created_at)})</span>
        </span>
        <span class="qr-history-actions">
          <button type="button" class="qr-history-view" data-id="${c.id}">Ver QR</button>
          <button type="button" class="qr-history-delete" data-id="${c.id}" title="Eliminar campaña">Eliminar</button>
        </span>
      </li>
    `,
      )
      .join("");

    qrHistoryList.querySelectorAll(".qr-history-view").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        const id = e.currentTarget.getAttribute("data-id");
        const campana = campanas.find((c) => c.id === id);
        if (campana) await mostrarQr(campana.evento, campana.capturado_por);
      });
    });

    qrHistoryList.querySelectorAll(".qr-history-delete").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        const id = e.currentTarget.getAttribute("data-id");
        if (
          !confirm(
            "Eliminar esta campaña? El enlace/QR ya impreso dejara de aparecer aqui, pero seguira funcionando si alguien lo tiene guardado.",
          )
        )
          return;

        const { error } = await supabase
          .from(TABLA_CAMPANAS)
          .delete()
          .eq("id", id);

        if (error) {
          console.error("Error al eliminar campaña:", error);
          alert("No se pudo eliminar la campaña. Intenta de nuevo.");
          return;
        }

        campanas = campanas.filter((c) => c.id !== id);
        renderHistorial();
      });
    });
  }

  async function mostrarQr(evento, capturador) {
    const url = construirUrl(evento, capturador);
    await QRCode.toCanvas(qrCanvas, url, { width: 260, margin: 2 });
    qrLinkInput.value = url;
    qrResult.classList.add("visible");
    qrResult.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const evento = slugify(document.getElementById("qrEvento").value);
    const capturador = slugify(document.getElementById("qrCapturador").value);

    if (!evento || !capturador) return;

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;

    // Guarda la campaña en Supabase para que persista entre sesiones.
    // Si el mismo evento+capturador ya existia, "upsert" simplemente lo
    // reutiliza en vez de crear un duplicado.
    const { data, error } = await supabase
      .from(TABLA_CAMPANAS)
      .upsert(
        [
          {
            evento,
            capturado_por: capturador,
            creado_por_email: currentUserEmail || null,
          },
        ],
        { onConflict: "evento,capturado_por" },
      )
      .select()
      .single();

    submitBtn.disabled = false;

    if (error) {
      console.error("Error al guardar la campaña:", error);
      alert(
        "No se pudo guardar la campaña. Verifica tu conexion e intenta de nuevo.",
      );
      return;
    }

    await mostrarQr(data.evento, data.capturado_por);
    await cargarCampanas();
  });

  qrCopyBtn.addEventListener("click", async () => {
    await navigator.clipboard.writeText(qrLinkInput.value);
    qrCopyBtn.textContent = "Copiado!";
    setTimeout(() => {
      qrCopyBtn.textContent = "Copiar";
    }, 1500);
  });

  qrDownloadBtn.addEventListener("click", () => {
    const evento = document.getElementById("qrEvento").value || "qr";
    const link = document.createElement("a");
    link.download = `hipatia-qr-${slugify(evento)}.png`;
    link.href = qrCanvas.toDataURL("image/png");
    link.click();
  });

  cargarCampanas();
}

init();
