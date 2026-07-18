import { supabase } from "../lib/supabaseClient.js";

// Si ya hay una sesion activa, saltar directo al dashboard.
const {
  data: { session },
} = await supabase.auth.getSession();
if (session) {
  window.location.replace("/admin/dashboard");
}

const loginForm = document.getElementById("loginForm");
const loginSubmit = document.getElementById("loginSubmit");
const loginError = document.getElementById("loginError");

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  loginError.classList.remove("visible");
  loginSubmit.disabled = true;

  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;

  const { error } = await supabase.auth.signInWithPassword({ email, password });

  loginSubmit.disabled = false;

  if (error) {
    console.error("Error de inicio de sesion:", error);
    loginError.textContent = "Correo o contrasena incorrectos.";
    loginError.classList.add("visible");
    return;
  }

  window.location.href = "/admin/dashboard";
});
