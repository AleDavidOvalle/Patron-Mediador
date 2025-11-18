// Simula inventario: reserva o falla por stock insuficiente
const STOCK = {
  "AGUA_TRATADA": 50,
  "AGUA_CRUDA": 10,
  "SUPERVISION": 100
};

export function registerInventory(mediator) {
  mediator.on("OrderPlaced", async ({ orderId, items }) => {
    // Verifica stock
    const ok = items.every(it => (STOCK[it.sku] ?? 0) >= it.qty);
    if (!ok) {
      await mediator.emit("StockReservationFailed", { orderId, reason: "Stock insuficiente" });
      return;
    }
    // Reserva
    for (const it of items) STOCK[it.sku] -= it.qty;
    await mediator.emit("StockReserved", { orderId, items });
  });

  // (Opcional) Reversa stock si pago falla
  mediator.on("BillingFailed", async ({ orderId, reason, items }) => {
    for (const it of items) {
      STOCK[it.sku] = (STOCK[it.sku] ?? 0) + it.qty;
    }
  });

  return {
    getSnapshot: () => ({ ...STOCK })
  };
}
