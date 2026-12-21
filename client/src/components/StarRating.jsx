import React from 'react';
import { Star } from 'lucide-react';

const sizes = {
	sm: 'size-4',
	md: 'size-6'
};

const stars = [1, 2, 3, 4, 5];

const StarRating = ({
	value = 0,
	size = 'md',
	onChange,
	name = 'rating',
	legend = 'Your rating'
}) => {
	if (!onChange) {
		return (
			<span
				role='img'
				aria-label={`Rated ${value} out of 5`}
				className='inline-flex gap-0.5'
			>
				{stars.map((star) => {
					const filled = star <= value;
					return (
						<Star
							key={star}
							className={`${sizes[size]} ${filled ? 'text-gold fill-gold' : 'text-leather'}`}
							strokeWidth={1.5}
							aria-hidden='true'
						/>
					);
				})}
			</span>
		);
	}

	return (
		<fieldset className='inline-flex gap-0.5 border-0 p-0 m-0'>
			<legend className='sr-only'>{legend}</legend>

			{stars.map((star) => {
				const filled = star <= value;
				const id = `${name}-${star}`;

				return (
					<span key={star} className='inline-flex'>
						<input
							type='radio'
							id={id}
							name={name}
							value={star}
							checked={value === star}
							onChange={() => onChange(star)}
							className='peer sr-only'
						/>
						<label
							htmlFor={id}
							className='cursor-pointer rounded-sm p-0.5 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-terracotta'
						>
							<Star
								className={`${sizes[size]} ${filled ? 'text-gold fill-gold' : 'text-leather'}`}
								strokeWidth={1.5}
								aria-hidden='true'
							/>
							<span className='sr-only'>
								{star} {star === 1 ? 'star' : 'stars'}
							</span>
						</label>
					</span>
				);
			})}
		</fieldset>
	);
};

export default StarRating;
