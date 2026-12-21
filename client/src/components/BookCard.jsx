import React from 'react';
import BookCover from './BookCover';
import StatusBadge from './StatusBadge';
import ProgressBar from './ProgressBar';
import { Link } from 'react-router-dom';
import StarRating from './StarRating';

const BookCard = ({
	book,
	to,
	status,
	currentPage,
	pageCount,
	rating,
	action
}) => {
	const meta = [book.author, book.firstPublished].filter(Boolean).join('  ·  ');

	return (
		<article className='flex flex-col gap-3 p-3 bg-surface border border-parchment rounded-md shadow-card transition hover:shadow-lift hover:-translate-y-0.5'>
			<Link
				to={to}
				className='flex flex-col gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta'
			>
				<BookCover title={book.title} coverId={book.coverId} />

				<div className='flex flex-col gap-1'>
					<h3 className='font-serif text-lg leading-6 font-semibold text-ink line-clamp-2'>
						{book.title}
					</h3>
					{meta && <p className='text-sm text-graphite'>{book.author}</p>}
				</div>

				{status && <StatusBadge status={status} />}
				{status === 'reading' && (
					<ProgressBar current={currentPage} total={pageCount} />
				)}
			</Link>

			{status === 'finished' && rating ? (
				<StarRating value={rating} size='sm' />
			) : (
				<StarRating value={0} size='sm' />
			)}

			{action}
		</article>
	);
};

export default BookCard;
