import { Router } from 'express';
import bcrypt from 'bcrypt';
import { query } from '../db.js';
import { HttpError } from '../lib/HttpError.js';

const router = Router();

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//Sign Up Route
router.post('/signup', async (req, res, next) => {
	try {
		//Reading and Cleaning the Input
		const email = (req.body.email ?? '').trim().toLowerCase();
		const displayName = (req.body.displayName ?? '').trim();
		const password = req.body.password ?? '';

		//
		if (!EMAIL_PATTERN.test(email)) {
			throw new HttpError(400, 'invalid_email', 'Enter a valid email address.');
		}

		if (!displayName) {
			throw new HttpError(400, 'invalid_name', 'Enter your name.');
		}

		if (password.length < 8) {
			throw new HttpError(
				400,
				'invalid_password',
				'Password must be at least 8 characters.'
			);
		}

		const password_hash = await bcrypt.hash(password, 12);

		const result = await query(
			`INSERT INTO users (email, display_name, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id, email, display_name AS "displayName"`,
			[email, displayName, password_hash]
		);

		const user = result.rows[0];

		req.session.userId = user.id;

		res.status(201).json({ user });
	} catch (error) {
		if (error.code === '23505') {
			return next(
				new HttpError(
					409,
					'email_taken',
					'An account with that email already exists.'
				)
			);
		}
		next(error);
	}
});

//Login Route
router.post('/login', async (req, res, next) => {
	try {
		const email = (req.body.email ?? '').trim().toLowerCase();
		const password = req.body.password ?? '';

		if (!email || !password) {
			throw new HttpError(
				400,
				'missing_fields',
				'Enter your email and password.'
			);
		}

		const result = await query(
			`SELECT id, email, display_name AS "displayName", password_hash
       FROM users
       WHERE email = $1`,
			[email]
		);

		const found = result.rows[0];

		if (!found) {
			throw new HttpError(
				401,
				'bad_credentials',
				'Email or password is incorrect.'
			);
		}

		const matches = await bcrypt.compare(password, found.password_hash);

		if (!matches) {
			throw new HttpError(
				401,
				'bad_credentials',
				'Email or password is incorrect.'
			);
		}

		req.session.userId = found.id;

		const user = {
			id: found.id,
			email: found.email,
			displayName: found.displayName
		};

		res.json({ user });
	} catch (error) {
		next(error);
	}
});

//Sign Out Route
router.post('/logout', (req, res, next) => {
	req.session.destroy((err) => {
		if (err) return next(err);
		res.clearCookie('connect.sid');
		res.status(204).end();
	});
});

export default router;
