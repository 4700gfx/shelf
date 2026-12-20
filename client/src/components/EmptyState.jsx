import React from 'react';
import { Library } from 'lucide-react';

const EmptyState = ({ icon: Icon = Library, title, body, action }) => {
	return (
		<div className='flex flex-col items-center text-center gap-3 py-12 px-4 text-graphite'>
			<Icon
				className='size-10 text-leather'
				strokeWidth={1.75}
				aria-hidden='true'
			/>
			<h2 className='font-serif text-xl font-semibold text-ink'>{title}</h2>
			{body && <p className='text-base max-w-90'>{body}</p>}
			{action}
		</div>
	);
};

export default EmptyState;
