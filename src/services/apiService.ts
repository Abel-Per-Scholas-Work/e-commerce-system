import ErrorHandling from "../utils/errorHandle";
import Product from "../models/Product";

export default async function fetchProduct(): Promise<Product[] | undefined> {
	try {
		const res = await fetch("https://dummyjson.com/products");
		console.log(res);
		if (res.ok) {
			const data = await res.json();
			return data.products;
		} else if (res.status >= 400 && res.status <= 499) {
			throw new ErrorHandling().error400();
		} else if (res.status >= 500 && res.status <= 599) {
			throw new ErrorHandling().error500();
		} else {
			throw new ErrorHandling().dataError();
		}
	} catch (e) {
		console.error(e);
	}
}
