// Simula facturación: genera factura y puede fallar aleatoriamente si quieres
let seq = 1;

export function registerBilling(mediator) {
  mediator.on("StockReserved", async ({ orderId, items }) => {
    // “Genera” factura
    const invoiceId = `FAC-${String(seq++).padStart(5, "0")}`;
    const total = items.reduce((acc, it) => acc + it.qty * (it.price ?? 1), 0);

    // Podrías simular fallo si total==0, etc.
    if (total <= 0) {
      await mediator.emit("BillingFailed", { orderId, items, reason: "Total inválido" });
      return;
    }

    await mediator.emit("InvoiceGenerated", { orderId, invoiceId, total });
  });
}
