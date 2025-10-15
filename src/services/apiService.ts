import { handleAPIError, APIError } from "../utils/errorHandle";
import Product from "../models/Product";

export default async function fetchProduct(): Promise<Product[] | undefined> {
	try {
		const res = await fetch("https://dummyjson.com/products");
		// check if response is NOT ok, then throw and API Error
		if (!res.ok) {
			throw new APIError("Error fetching data from API.", res.status);
		}

		// parse the data and return it
		const data = await res.json();
		// console.log('DATA: ', data);

		return data.products;
	} catch (error: APIError | any) {
		handleAPIError(error);
	}
}
