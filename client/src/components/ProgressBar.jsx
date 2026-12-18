const heights = {
	sm: 'h-1.5',
	lg: 'h-2.5'
};

export default function ProgressBar({ current = 0, total, size = 'sm' }) {
	if (!total) {
		return <p className='text-xs font-medium text-graphite'>Page {current}</p>;
	}

	const percent = Math.min(
		100,
		Math.max(0, Math.round((current / total) * 100))
	);

	return (
		<div className='flex items-center gap-2'>
			<div
				role='progressbar'
				aria-valuemin={0}
				aria-valuemax={100}
				aria-valuenow={percent}
				aria-label='Reading Progress'
				className={`flex-1 bg-linen rounded-pill overflow-hidden ${heights[size]}`}
			>
				<div
					className='h-full bg-terracotta rounded-pill'
					style={{ width: `${percent}%` }}
				/>
			</div>
			<span className='text-xs font-medium text-graphite min-w-8 text-right'>
				{percent}%
			</span>
		</div>
	);
}
