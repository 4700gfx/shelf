import 'dotenv/config';
import express from 'express';
import { query } from './db.js';

//Add Express Framework into a Variable
const app = express();
const PORT = process.env.PORT || 3000;

//Allows Express to Read JSON Request Bodies
app.use(express.json());

app.get('/api/health', async (req, res, next) => {
	try {
		//Uses Query from db.js to get Current Time
		const result = await query('SELECT NOW()');
		res.json({ ok: true, db: result.rows[0].now });
	} catch (err) {
		next(err);
	}
});

app.listen(PORT, () => {
	console.log(`Shelf API listening on http://localhost:${PORT}`);
});
