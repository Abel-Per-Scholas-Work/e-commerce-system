import Product from "../models/Product";

export function calculateTax(product: Product): number {
	if (product.category === "groceries") {
		const taxRate = product.price * (3 / 100);
		return Number(taxRate.toFixed(2));
	} else {
		const taxRate = product.price * (4.75 / 100);
		return Number(taxRate.toFixed(2));
	}
}
