exports.handler = async (event) => {
  const allowedOrigin = (process.env.ALLOWED_ORIGIN || "https://dmrwebdesign.com.ar").replace(/\/$/, "");
  const requestOrigin = (event.headers && (event.headers.origin || event.headers.Origin) || "").replace(/\/$/, "");

  const corsHeaders = {
    "Access-Control-Allow-Origin": allowedOrigin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };

  const headers = {
    ...corsHeaders,
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  };

  const reply = (statusCode, body) => ({
    statusCode,
    headers,
    body: body === "" ? "" : JSON.stringify(body)
  });

  if (requestOrigin && requestOrigin !== allowedOrigin) {
    return reply(403, { success: false, message: "Origen no autorizado." });
  }

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers: corsHeaders, body: "" };
  }

  if (event.httpMethod !== "POST") {
    return reply(405, { success: false, message: "Método no permitido." });
  }

  if (!process.env.APPS_SCRIPT_URL || !process.env.API_SHARED_SECRET) {
    return reply(503, { success: false, message: "El servicio de confirmaciones todavía no está configurado." });
  }

  let data;
  try {
    data = JSON.parse(event.body || "{}");
  } catch {
    return reply(400, { success: false, message: "La solicitud no contiene datos válidos." });
  }

  const name = String(data.name || "").trim();
  const adults = Number(data.adults);
  const children = Number(data.children);
  if (data.website) return reply(200, { success: true, message: "Confirmación recibida." });
  if (!name || name.length > 120 || !Number.isInteger(adults) || adults < 0 ||
      !Number.isInteger(children) || children < 0 || adults + children < 1) {
    return reply(400, { success: false, message: "Revisá el nombre y las cantidades de adultos y niños." });
  }

  const payload = {
    secret: process.env.API_SHARED_SECRET,
    name,
    adults,
    children,
    phone: String(data.phone || "").slice(0, 40),
    dietary: String(data.dietary || "").slice(0, 1000),
    comments: String(data.comments || "").slice(0, 1500),
    source: "Formulario"
  };

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(process.env.APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      signal: controller.signal,
      redirect: "follow"
    });
    const text = await response.text();
    let result;
    try {
      result = JSON.parse(text);
    } catch {
      throw new Error("El servidor de registro devolvió una respuesta inesperada.");
    }
    if (!response.ok || !result.success) {
      return reply(502, { success: false, message: result.message || "No se pudo registrar la confirmación." });
    }
    return reply(200, { success: true, message: "Confirmación registrada." });
  } catch (error) {
    const message = error.name === "AbortError" ? "El servidor tardó demasiado en responder." : error.message;
    return reply(502, { success: false, message: `${message} Intentá nuevamente en unos minutos.` });
  } finally {
    clearTimeout(timeout);
  }
};
