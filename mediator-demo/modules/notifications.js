// Simula notificaciones por email / WhatsApp
export function registerNotifications(mediator) {
  mediator.on("InvoiceGenerated", async ({ orderId, invoiceId, total }) => {
    await mediator.emit("NotificationSent", {
      orderId,
      channel: "email",
      message: `Tu factura ${invoiceId} por $${total} fue generada.`
    });
  });

  mediator.on("StockReservationFailed", async ({ orderId, reason }) => {
    await mediator.emit("NotificationSent", {
      orderId,
      channel: "email",
      message: `No pudimos procesar tu orden ${orderId}: ${reason}.`
    });
  });
}
