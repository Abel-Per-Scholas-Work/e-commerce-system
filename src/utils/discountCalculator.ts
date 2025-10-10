import Product from "../models/Product";

export function calculateDiscount(product: Product): number {
	const discountAmount = product.price * (product.discountPercentage / 100);
	return Number(discountAmount.toFixed(2));
}
