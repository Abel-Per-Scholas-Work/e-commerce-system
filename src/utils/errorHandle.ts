// export default class ErrorHandling extends Error {
// 	constructor() {
// 		super();
// 		this.name = "ErrorHandling";
// 	}
// 	error400() {
// 		// return (this.message = "This URL does not exist");
// 		console.error("This URL does not exist");
// 	}
// 	error500() {
// 		console.error((this.message = "Server Error"));
// 	}
// 	dataError() {
// 		console.error((this.message = "Data is corrupted"));
// 	}
// }

export class APIError extends Error {
	statusCode: number;

	constructor(message: string, statusCode: number) {
		super(message);
		this.statusCode = statusCode;
	}
}

export function handleAPIError(error: APIError) {
	if (error instanceof APIError) {
		console.error(
			"API Error:",
			error.message,
			"Status Code:",
			error.statusCode
		);
	} else {
		console.error("An unexpected error occurred:", error);
	}
}
