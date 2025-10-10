export default class Product {
	private id: number;
	title: string;
	description: string;
	category: string;
	price: number;
	discountPercentage: number;

	constructor(
		id: number,
		title: string,
		description: string,
		category: string,
		price: number,
		discountPercentage: number
	) {
		this.id = id;
		this.title = title;
		this.description = description;
		this.category = category;
		this.price = price;
		this.discountPercentage = discountPercentage;
	}

	displayDetails() {
		console.log(
			"Product detaits: \n",
			this.id,
			this.title,
			this.description,
			this.category,
			this.price,
			this.discountPercentage
		);
	}

	getPriceWithDiscount(): number {
		return this.price;
	}
}
