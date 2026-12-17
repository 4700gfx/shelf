const heights = {};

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
			<div>
				<div></div>
			</div>
		</div>
	);
}
