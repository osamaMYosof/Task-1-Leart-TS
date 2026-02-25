import { products } from "./database";
import type { Product } from "./types";


export function addProduct(product: Product): void {
	products.push(product);
}

export function getAllProducts(): Product[] {
	return products;
}

export function getProductById(id: number): Product | undefined {
	return products.find((product) => product.id === id);
}

export function updateProduct(id: number, updatedProduct: Partial<Product>): void {
	const product = getProductById(id);
	if (product) {
		Object.assign(product, updatedProduct);
	}
}

export function deleteProduct(id: number): void {
	const index = products.findIndex((product) => product.id === id);
	if (index !== -1) {
		products.splice(index, 1);
	}
}

