import React from 'react';
import { NavLink, Link } from 'react-router-dom';

const Header = () => {
	const baseLink =
		'inline-flex items-center min-h-11 px-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta';

	const headerClass = `${baseLink} font-serif text-2xl`;

	function navClass({ isActive }) {
		return `${baseLink} ${isActive ? 'text-terracotta font-semibold' : 'text-graphite hover:text-ink'}`;
	}

	return (
		<header className='bg-surface border-b border-parchment'>
			<div className='mx-auto max-w-content px-4 py-2 md:px-8 flex items-center justify-between'>
				<Link to={'/'} className={`${headerClass}`}>
					{' '}
					Shelf{' '}
				</Link>

				<nav className='flex gap-1'>
					<NavLink to='/shelf' className={navClass}>
						{' '}
						Shelf{' '}
					</NavLink>
					<NavLink to='/search' className={navClass}>
						{' '}
						Search{' '}
					</NavLink>
					<NavLink to='/stats' className={navClass}>
						{' '}
						Stats{' '}
					</NavLink>
				</nav>
			</div>
		</header>
	);
};

export default Header;
