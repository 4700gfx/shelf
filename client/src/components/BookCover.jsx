export default function BookCover({ title, coverId, className = '' }) {
	const coverUrl = coverId
		? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
		: null;

	const letter = title.trim().charAt(0).toUpperCase() || '?';

	return (
		<div
			className={`aspect-[2/3] rounded-cover overflow-hidden bg-linen shadow-card ${className}`}
		>
			{coverUrl ? (
				<img
					src={coverUrl}
					alt={`Cover of ${title}`}
					loading='lazy'
					className='w-full h-full object-cover block'
				/>
			) : (
				<div
					role='img'
					aria-label={`No cover for ${title}`}
					className='w-full h-full flex items-center justify-center font-serif font-semibold text-5xl text-graphite'
				>
					{letter}
				</div>
			)}
		</div>
	);
}
