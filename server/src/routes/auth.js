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
	}
});
