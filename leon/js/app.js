(() => {
  const cfg = window.EVENT_CONFIG;
  const img = (key) => `assets/images/${cfg.images[key]}`;
  document.querySelectorAll("[data-image]").forEach(el => {
    const key = el.dataset.image;
    if (cfg.images[key]) el.src = encodeURI(img(key));
  });
  // Fondos y textos centralizados en config.js
  document.querySelectorAll("[data-bg]").forEach(el => {
    if (cfg.images[el.dataset.bg]) el.style.backgroundImage = `url("${encodeURI(img(el.dataset.bg))}")`;
  });
  document.querySelectorAll("[data-cfg]").forEach(el => {
    const k = el.dataset.cfg;
    el.textContent = k === "rsvpDeadlineUpper" ? cfg.rsvpDeadline.toUpperCase() : (cfg[k] ?? "");
  });

  const maps = document.getElementById("mapsLink");
  maps.href = cfg.mapsUrl;

  const photo = document.getElementById("leonPhoto");
  const placeholder = document.getElementById("photoPlaceholder");
  photo.addEventListener("load", () => {
    photo.hidden = false;
    placeholder.hidden = true;
  });
  photo.addEventListener("error", () => {
    photo.hidden = true;
    placeholder.hidden = false;
  });
  // La imagen no existe en el ZIP: se mantiene el placeholder hasta agregar la foto real.

  const form = document.getElementById("rsvpForm");

  const status = document.getElementById("formStatus");
  const submit = form.querySelector(".submit-button");
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (submit.disabled) return;
    const data = new FormData(form);
    const adults = Number(data.get("adults"));
    const children = Number(data.get("children"));
    const name = String(data.get("name") || "").trim();
    if (!name || !Number.isInteger(adults) || adults < 0 ||
        !Number.isInteger(children) || children < 0 || adults + children < 1) {
      status.textContent = "Revisá los datos: ingresá tu nombre y al menos una persona entre adultos y niños.";
      status.className = "form-status error";
      return;
    }
    const payload = {
      name, adults, children,
      phone: String(data.get("phone") || "").trim(),
      dietary: String(data.get("dietary") || "").trim(),
      comments: String(data.get("comments") || "").trim(),
      website: String(data.get("website") || "")
    };
    submit.disabled = true;
    submit.textContent = "Enviando…";
    status.textContent = "Estamos registrando tu confirmación.";
    status.className = "form-status";
    try {
      const response = await fetch(cfg.apiEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.success) throw new Error(result.message || "No pudimos registrar la confirmación.");
      status.textContent = "¡Hakuna Matata! Tu confirmación fue registrada correctamente. ¡Nos vemos en la aventura!";
      status.className = "form-status success";
      form.reset();
    } catch (error) {
      status.textContent = `${error.message} Podés intentar nuevamente o confirmar por WhatsApp.`;
      status.className = "form-status error";
    } finally {
      submit.disabled = false;
      submit.textContent = "Enviar confirmación";
    }
  });
})();