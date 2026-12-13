const Card = ({ status }) => {
	return (
		<div>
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

				<div>{status}</div>
				<button className='text-on-accent bg-terracotta px-3 py-2 my-3 rounded-sm hover:bg-clay'>
					Add to Shelf
				</button>
			</div>
		</div>
	);
};

export default Card;
