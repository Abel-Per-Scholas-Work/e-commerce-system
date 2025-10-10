export default async function fetchProduct(): Promise<unknown> {
	try {
		const res = await fetch("https://dummyjson.com/products");
		if (res.ok) {
			const data = await res.json();
			return data.products;
		} else {
			throw new Error("Data error occurred");
		}
	} catch (e) {
		console.log(e);
	}
}
