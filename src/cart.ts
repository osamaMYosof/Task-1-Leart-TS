import {type Product, type CartItem} from "./types";

let cart: CartItem[] = [];

export function addToCart(product: Product, quantity: number, discount?: number): void {
    const cartItem : CartItem = {
        product,
        quantity,
        ...(discount !== undefined && { discount }),
    };
    cart.push(cartItem);
}

export function deleteFromCart(productId: number): void {
    cart = cart.filter(item => item.product.id !== productId);
}

export function printCart(): void {    console.log("Cart Contents:");
    cart.forEach(item => {
        const { product, quantity, discount } = item;
        console.log(`- ${product.name} (x${quantity}) - $${product.price} each${discount ? ` with ${discount}% discount` : ""}`);
    });
}


