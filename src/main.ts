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

console.log("Products: \n", products);
console.log(
	`This is a product name ${products[0].title} with cost ${
		products[0].price
	}, it discounted at ${calculateDiscount(
		products[0]
	)} and taxed at ${calculateTax(products[0])}`
);
console.log(
	`This is a product name ${products[9].title} with cost ${
		products[9].price
	}, it discounted at ${calculateDiscount(
		products[9]
	)} and taxed at ${calculateTax(products[9])}`
);
console.log(
	`This is a product name ${products[17].title} with cost ${
		products[17].price
	}, it discounted at ${calculateDiscount(
		products[17]
	)} and taxed at ${calculateTax(products[17])}`
);
