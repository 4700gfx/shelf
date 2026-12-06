import { HttpError } from '../lib/HttpError.js';

export function errorHandler(err, req, res, next) {
	console.log(err);

	if (err instanceof HttpError) {
		return res
			.status(err.status)
			.json({ error: { code: err.code, message: err.message } });
	}

	res.status(500).json({
		error: {
			code: 'server_error',
			message: `Something went wrong on our end. Try again`
		}
	});
}
