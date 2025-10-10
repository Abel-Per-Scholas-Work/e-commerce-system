export default class ErrorHandling extends Error {
	constructor() {
		super();
		this.name = "ErrorHandling";
	}

	error400() {
		// return (this.message = "This URL does not exist");
		console.error("This URL does not exist");
	}
	error500() {
		console.error((this.message = "Server Error"));
	}
	dataError() {
		console.error((this.message = "Data is corrupted"));
	}
}
