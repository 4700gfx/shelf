import { useEffect, useState } from 'react';

function App() {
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
			<h1 className='font-serif'> Shelf </h1>
			<div className=' card-container mx-3 my-10'>
				<div className='test-card max-w-sm border bg-surface border-parchment rounded-md shadow-card p-6'>
					<h3 className='mb-2 text-2xl font-serif text-terracotta'>
						{' '}
						Book Title
					</h3>
					<p className='text-base text-graphite'>
						lorem ipsum dolor sit amet consectetur adipiscing elit atque
						excepteur sit velit pariatur quibusdam omnis est ut quis quos
						imperdiet voluptas in elit nulla in praesentium aliquip dolor duis
						ut excepteur voluptatum imperdiet aliqua in est non cupiditate eu et
						et accusamus possimus laboris laboris velit minim harum ea est
					</p>
				</div>

				<div className='font-serif'>{statusText}</div>
				<button className='text-on-accent bg-terracotta px-3 py-2 my-3 rounded-sm hover:bg-clay'>
					Add to Shelf
				</button>
			</div>
		</div>
	);
}

export default App;
