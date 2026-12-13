import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
	return (
		<div>
			<h1 className='font-serif text-3xl'> Page Not Found!</h1>
			<p>
				That page isn't on any shelf. Please check your search and try again
			</p>
			<Link
				to='/shelf'
				className='text-terracotta hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:ouitline-terracotta'
			>
				{' '}
				Go to your shelf
			</Link>
		</div>
	);
};

export default NotFound;
