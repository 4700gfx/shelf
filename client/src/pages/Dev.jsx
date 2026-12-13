import React from 'react';
import { useEffect, useState } from 'react';
import Card from '../components/Card';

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

	return <Card status={statusText} />;
};

export default Dev;
