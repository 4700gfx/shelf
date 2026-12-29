import { Router } from 'express';
import bcrypt from 'bcrypt';
import { query } from '../db.js';
import { HttpError } from '../lib/HttpError.js';

const router = Router();

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.post('/signup', async (req, res, next) => {
	try {
		//Reading and Cleaning the Input
		const email = (req.body.email ?? '').trim().toLowerCase();
		const displayName = (req.body.displayName ?? '').trim();
		const password = req.body.password ?? '';

		if (!EMAIL_PATTERN.test(email)) {
			throw new HttpError(400, 'invalid_email', 'Enter a valid email address');
		}

		if (!displayName) {
			throw new HttpError(400, 'invalid_name', 'Enter your name');
		}

		if (password.length < 8) {
			throw new HttpError(
				400,
				'invalid_password',
				'Password must be at least 8 characters'
			);
		}

		const result = await query(
			`INSERT INTO users (email, display_name, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id, email, display_name AS "displayName"`[
				[email, displayName, password]
			]
		);

		const user = result.rows[0];

		req.session.userId = user.displayName;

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

export default router;
