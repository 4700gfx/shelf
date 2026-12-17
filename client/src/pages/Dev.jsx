import React from 'react';
import { useEffect, useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import TextField from '../components/TextField';
import StatusBadge from '../components/StatusBadge';
import { STATUS_ORDER } from '../lib/constants';
import BookCover from '../components/BookCover';

const Dev = () => {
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
		</div>
	);
};

export default Dev;
