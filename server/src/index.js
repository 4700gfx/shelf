import 'dotenv/config';
import express from 'express';
import { query } from './db.js';
import { HttpError } from './lib/HttpError.js';
import { errorHandler } from './middleware/errorHandler.js';

//Add Express Framework into a Variable
const app = express();
const PORT = process.env.PORT || 3000;

//Allows Express to Read JSON Request Bodies
app.use(express.json());

//Routes for API
app.get('/api/health', async (req, res, next) => {
	try {
		//Uses Query from db.js to get Current Time
		const result = await query('SELECT NOW()');
		res.json({ ok: true, db: result.rows[0].now });
	} catch (err) {
		next(err);
	}
});

//Error Handlers and Parsers
app.use('/api', (req, res, next) => {
	next(new HttpError(404, 'not_found', `We couldn't find that.`));
});

app.use(errorHandler);

app.listen(PORT, () => {
	console.log(`Shelf API listening on http://localhost:${PORT}`);
});
