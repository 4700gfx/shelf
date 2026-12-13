import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';

const Layout = () => {
	return (
		<div>
			<Header />
			<main className='mx-auto max-w-content px-4 md:px-8'>
				<Outlet></Outlet>
			</main>
		</div>
	);
};

export default Layout;
