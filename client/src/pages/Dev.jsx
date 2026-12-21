import React from 'react';
import { useEffect, useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import TextField from '../components/TextField';
import StatusBadge from '../components/StatusBadge';
import { STATUS_ORDER } from '../lib/constants';
import BookCover from '../components/BookCover';
import ProgressBar from '../components/ProgressBar';
import BookCard from '../components/BookCard';
import EmptyState from '../components/EmptyState';
import { Search, BarChart3 } from 'lucide-react';
import StarRating from '../components/StarRating';
import StatusTabs from '../components/StatusTabs';

const Dev = () => {
	const [rating, setRating] = useState(0);
	const [tab, setTab] = useState('reading');

	const sampleBooks = [
		{
			id: 1,
			title: 'Dune',
			author: 'Frank Herbert',
			coverId: 11481354,
			firstPublished: 1965,
			status: 'reading',
			currentPage: 120,
			pageCount: 412
		},
		{
			id: 2,
			title: 'The Left Hand of Darkness and a Very Long Subtitle That Goes On',
			author: 'Ursula K. Le Guin',
			firstPublished: 1969,
			status: 'finished'
		},
		{
			id: 3,
			title: 'Piranesi',
			author: 'Susanna Clarke',
			status: 'want_to_read'
		},
		{ id: 4, title: 'Unknown Book' }
	];

	const [dbTime, setDbTime] = useState(null);
	const [error, setError] = useState(null);

	useEffect(() => {
		async function fetchData() {
			try {
				//Fetches from the API via Vite Proxy
				const res = await fetch(`/api/health`);
				if (!res.ok) throw new Error('API Not Connected');
				const dbValue = await res.json();
				setDbTime(dbValue.db);
			} catch (error) {
				setError(`Couldn't reach the server. Try again.`);
				console.error(error);
			}
		}

		fetchData();
	}, []);

	let statusText;
	if (error !== null) {
		statusText = <p className='text-brick'>{error}</p>;
	} else if (dbTime === null) {
		statusText = <p>Loading......</p>;
	} else {
		statusText = <p>{dbTime}</p>;
	}

	return (
		<div>
			<Card status={statusText} />
			<div className='flex flex-wrap gap-3'>
				<Button>Add to shelf</Button>
				<Button variant='secondary'>Cancel</Button>
				<Button variant='ghost'>Edit review</Button>
				<Button variant='danger'>Remove from shelf</Button>
				<Button size='sm'>Log reading</Button>
				<Button disabled>Saving…</Button>
			</div>
			<div className='flex flex-col gap-6 mt-5'>
				<TextField id='name' label='Display name' />
				<TextField
					id='email'
					label='Email'
					type='email'
					hint="We'll never share it."
				/>
				<TextField
					id='pages'
					label='End page'
					error='End page must be after start page.'
				/>
			</div>
			{STATUS_ORDER.map((code) => {
				return <StatusBadge key={code} status={code} />;
			})}
			<div className='flex gap-6'>
				<BookCover title='Dune' coverId={11481354} className='w-40' />{' '}
				{/* your real cover_i */}
				<BookCover title='the left hand of darkness' className='w-40' />
				<BookCover title='' className='w-40' />
			</div>
			<div className='flex flex-col gap-4 max-w-xs'>
				<ProgressBar current={120} total={412} />
				<ProgressBar current={300} total={300} size='lg' />
				<ProgressBar current={450} total={400} />
				<ProgressBar current={42} />
			</div>
			<div className='grid grid-cols-2 md:grid-col-3 xl:grid-cols-5 gap-6'>
				{sampleBooks.map((book) => (
					<BookCard
						key={book.id}
						book={book}
						to={`/books/${book.id}`}
						status={book.status}
						currentPage={book.currentPage}
						pageCount={book.pageCount}
						action={<Button size='sm'> Add to Shelf</Button>}
					/>
				))}
			</div>
			<div>
				<EmptyState
					title='No books here yet'
					body='Find your next read.'
					action={<Button>Search for a book</Button>}
				/>
				<EmptyState icon={Search} title='No books found for "xyz"' />
				<EmptyState
					icon={BarChart3}
					title='No stats yet'
					body='Log a reading session to see your stats grow.'
				/>
			</div>
			<div className='flex flex-col gap-3'>
				<StarRating value={rating} onChange={setRating} name='test-rating' />
				<p>You picked: {rating}</p>
			</div>
			<StatusTabs
				value={tab}
				onChange={setTab}
				counts={{
					reading: 3,
					want_to_read: 12,
					finished: 8,
					did_not_finish: 1
				}}
			/>
			<p>Selected: {tab}</p>
		</div>
	);
};

export default Dev;
