// server.js
import express from "express";
import path from "path";
import { fileURLToPath } from "url";

import { Mediator } from "./core/mediator.js";
import { registerInventory } from "./modules/inventory.js";
import { registerBilling } from "./modules/billing.js";
import { registerNotifications } from "./modules/notifications.js";
import { makeOrderRoutes } from "./routes/orders.js";

/* ========= Resolución de rutas (ESM-friendly) ========= */
const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

/* ========= App base ========= */
const app = express();
app.use(express.json()); // Body JSON para POST /orders

/* ========= Servir la capa de presentación (separada) =========
   Coloca tu index.html y assets en: /public
   */
const publicDir = path.join(__dirname, "public");
app.use(express.static(publicDir));

/* ========= Mediator y módulos (Dominio) ========= */
const mediator = new Mediator();

const inventoryApi = registerInventory(mediator);
registerBilling(mediator);
registerNotifications(mediator);

/* ========= Rutas de dominio (API) ========= */
app.use("/orders", makeOrderRoutes(mediator, inventoryApi));

/* ========= Home (opcional; static ya lo sirve, pero dejamos explícito) ========= */
app.get("/", (_req, res) => {
  res.sendFile(path.join(publicDir, "index.html"));
});

/* ========= Salud (útil en demo) ========= */
app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "mediator-demo", ts: new Date().toISOString() });
});

/* ========= 404 para rutas no encontradas (solo API) ========= */
app.use((req, res, next) => {
  if (req.path.startsWith("/orders")) {
    return res.status(404).json({ ok: false, error: "Ruta no encontrada" });
  }
  next();
});

/* ========= Manejo básico de errores ========= */
app.use((err, _req, res, _next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ ok: false, error: "Error interno" });
});

/* ========= Arranque ========= */
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Mediator demo corriendo en http://localhost:${PORT}`);
});
