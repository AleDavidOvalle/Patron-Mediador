export class Inventory {
    private stock: Record<string, number> = {
        "Laptop": 10,
        "Mouse": 20,
        "Teclado": 15
    };

    checkStock(product: string, qty: number): boolean {
        console.log(`[Inventory] Verificando stock para ${product} (${qty})`);
        return this.stock[product] && this.stock[product] >= qty;
    }

    reduceStock(product: string, qty: number): void {
        console.log(`[Inventory] Reduciendo stock de ${product}`);
        this.stock[product] -= qty;
    }
}
