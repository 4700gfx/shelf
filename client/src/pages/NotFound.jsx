import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
	return (
		<div>
			<h1> That page is isn't on any shelf</h1>
			<Link to='/shelf'> Go to your shelf</Link>
		</div>
	);
};

export default NotFound;
