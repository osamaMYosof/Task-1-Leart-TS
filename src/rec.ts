import {type Reciept, type PaymentMethod, type OrderStatus} from "./types";

export function buildReciept(items: Reciept["items"], payment: PaymentMethod, status: OrderStatus): Reciept {
    const total = items.reduce((acc, item) => {
        const discount = item.discount ? item.discount : 0;
        return acc + (item.product.price * item.quantity) - discount;
    }, 0); 
    
    return {
        items,
        payment,
        status,
        total
    };
}

export function printReciept(reciept: Reciept): void {
    console.log("Reciept:");
    reciept.items.forEach((item) => {
        console.log(`${item.quantity} x ${item.product.name} - $${item.product.price * item.quantity}`);
        if (item.discount) {
            console.log(`  Discount: $${item.discount}`);
        }
    });
    console.log(`Total: $${reciept.total}`);
    console.log(`Payment Method: ${reciept.payment}`);
    console.log(`Status: ${reciept.status}`);
}

