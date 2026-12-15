import React from 'react';
import { STATUS } from '../lib/constants';
const baseClasses =
	'inline-flex items-center gap-1 text-sm font-medium py-0.5 pl-1.5 pr-2 rounded-pill';

const StatusBadge = ({ status }) => {
	const s = STATUS[status] ?? STATUS.want_to_read;
	const Icon = s.icon;

	return (
		<span className={`${baseClasses} ${s.classes}`}>
			<Icon className='size-3.5' strokeWidth={1.75} aria-hidden='true' />
			{s.label}
		</span>
	);
};

export default StatusBadge;
