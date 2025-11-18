import { Router } from "express";

export function makeOrderRoutes(mediator, inventoryApi) {
  const r = Router();

  // Crea orden y dispara el flujo vía Mediator
  r.post("/", async (req, res) => {
    const { orderId, items } = req.body || {};
    if (!orderId || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ ok:false, error:"orderId e items requeridos" });
    }
    await mediator.emit("OrderPlaced", { orderId, items });
    return res.json({ ok: true, orderId });
  });

  // Ver log para mostrar en la expo
  r.get("/log", (req, res) => {
    res.json(mediator.getLog());
  });

  // Snapshot de inventario
  r.get("/inventory", (req, res) => {
    res.json(inventoryApi.getSnapshot());
  });

  return r;
}
