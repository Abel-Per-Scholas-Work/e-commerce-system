//mport the product classes, tax calculator, and API service.
import Product from "./models/Product";
import { calculateDiscount } from "./utils/discountCalculator";
import { calculateTax } from "./utils/taxCalculator";
import apiServices from "./services/apiService";

/**
 * Create instances of Product by fetching product data from the API.
 */

//fetch data
const fetchedProducts: Product[] | undefined = await apiServices();

//Create instances of Product
const products: Product[] = [];

fetchedProducts?.forEach((item) => {
	const product = new Product(
		item.id,
		item.title,
		item.description,
		item.category,
		item.price,
		item.discountPercentage
	);
	products.push(product);
});

// console.log("This is all I got", products);
