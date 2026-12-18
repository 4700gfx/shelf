import React from 'react';
import BookCover from './BookCover';
import StatusBadge from './StatusBadge';
import ProgressBar from './ProgressBar';
import { Link } from 'react-router-dom';

const BookCard = ({ book, to, status, currentPage, pageCount, action }) => {
	const meta = [book.author, book.firstPublished].filter(Boolean).join('  .  ');

	return (
		<article className='flex flex-col gap-3 p-3 bg-surface border border-parchment rounded-md shadow-card transition hover:shadow-lift hover:-translate-y-0.5'>
			<Link to={to} className='flex flex-col gap-3 rounded-sm'>
				<BookCover title={book.title} coverId={book.coverId} />

				<div className='flex flex-col gap-1'>
					<h3>{book.title}</h3>
					{meta && <p></p>}
				</div>

				{status && <StatusBadge status={status} />}
				{status === 'reading' && (
					<ProgressBar current={currentPage} total={pageCount} />
				)}

				{action}
			</Link>
		</article>
	);
};

export default BookCard;
