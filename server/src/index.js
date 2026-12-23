import 'dotenv/config';
import express from 'express';
import { query } from './db.js';
import { HttpError } from './lib/HttpError.js';
import { errorHandler } from './middleware/errorHandler.js';
import session from 'express-session';
import connectPgSimple from 'connect-pg-simple';
import pool from './db.js';

//Add Express Framework into a Variable
const app = express();
const PORT = process.env.PORT || 3000;

//Allows Express to Read JSON Request Bodies
app.use(express.json());

const PgStore = connectPgSimple(session);

app.use(
	session({
		store: new PgStore({ pool, tableName: 'session' }),
		secret: process.env.SESSION_SECRET,
		resave: false,
		saveUninitialized: false,
		cookie: {
			httpOnly: true,
			sameSite: 'lax',
			secure: process.env.NODE_ENV === 'production',
			maxAge: 1000 * 60 * 60 * 24 * 30
		}
	})
);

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

app.get('/api/session-test', (req, res) => {
	req.session.views = (req.session.views ?? 0) + 1;
	res.json({ views: req.session.views });
});

app.use('/api', (req, res, next) => {
	next(new HttpError(404, 'not_found', `We couldn't find that.`));
});

app.use(errorHandler);

app.listen(PORT, () => {
	console.log(`Shelf API listening on http://localhost:${PORT}`);
});
