import { Inventory } from "../modules/inventory";
import { Billing } from "../modules/billing";
import { NotificationService } from "../modules/notifications";

export class OrderService {
    private inventory: Inventory;
    private billing: Billing;
    private notification: NotificationService;

    constructor() {
        // Acoplamiento directo: OrderService necesita conocer TODO
        this.inventory = new Inventory();
        this.billing = new Billing();
        this.notification = new NotificationService();
    }

    createOrder(customer: string, product: string, qty: number, price: number) {
        console.log(`\n[Order] Creando orden para ${customer}`);

        // 1. Validar inventario
        if (!this.inventory.checkStock(product, qty)) {
            console.log("[Order] ❌ No hay suficiente stock.");
            return;
        }

        // 2. Procesar pago
        const total = qty * price;
        if (!this.billing.processPayment(total)) {
            console.log("[Order] ❌ Error en el pago.");
            return;
        }

        // 3. Reducir stock
        this.inventory.reduceStock(product, qty);

        // 4. Notificar
        this.notification.sendEmail(
            customer,
            `Tu orden de ${qty} x ${product} fue procesada. Total: $${total}`
        );

        console.log("[Order] ✔ Orden completada sin Mediator (acoplamiento total).");
    }
}
