import { c as createComponent, r as renderComponent, a as renderTemplate, m as maybeRenderHead } from '../chunks/astro/server_BJvfNyyW.mjs';
import 'kleur/colors';
import 'html-escaper';
import { $ as $$Layout } from '../chunks/Layout_DLPZGWUW.mjs';
export { renderers } from '../renderers.mjs';

const $$Admin = createComponent(async ($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Panel de prospectos | Hipatia", "description": "Panel administrativo para ver las solicitudes de admisi\xF3n" }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<main class="section-padding"> <div class="container"> <div class="section-header"> <h1>Panel de prospectos</h1> <p>Consulta las solicitudes recibidas desde el formulario de contacto.</p> </div> <div id="adminPanel" class="card" style="padding: 1.5rem;"> <p>Cargando prospectos...</p> </div> </div> </main> ` })} `;
}, "/home/andres/Documentos/freelance/hipatia/src/pages/admin.astro", void 0);

const $$file = "/home/andres/Documentos/freelance/hipatia/src/pages/admin.astro";
const $$url = "/admin";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Admin,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
