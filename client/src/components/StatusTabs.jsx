import { STATUS, STATUS_ORDER } from '../lib/constants';

const tab =
	'inline-flex items-center gap-2 whitespace-nowrap min-h-11 px-3 rounded-sm text-sm font-medium';
const tab_on = 'bg-surface text-ink shadow-card';
const tab_off = 'text-graphite hover:text-ink';
const count = 'text-xs px-1.5 rounded-pill';
const count_on = 'bg-terracotta text-on-accent';
const count_off = 'bg-paper text-graphite';

export default function StatusTabs({ value, counts = {}, onChange }) {
	function handleKeyDown(e, index) {
		let nextIndex;
		if (e.key === 'ArrowRight') {
			nextIndex = (index + 1) % STATUS_ORDER.length;
		} else if (e.key === 'ArrowLeft') {
			nextIndex = (index - 1 + STATUS_ORDER.length) % STATUS_ORDER.length;
		} else return;

		e.preventDefault();
		onChange(STATUS_ORDER[nextIndex]);
		e.currentTarget.parentElement.children[nextIndex].focus();
	}

	return (
		<div
			role='tablist'
			aria-label='Shelves'
			className='flex gap-1 p-1 bg-linen rounded-md overflow-x-auto'
		>
			{STATUS_ORDER.map((code, index) => {
				const selected = code === value;

				return (
					<button
						key={index}
						type='button'
						role='tab'
						aria-selected={selected}
						tabIndex={selected ? 0 : -1}
						onClick={() => onChange(code)}
						onKeyDown={(e) => handleKeyDown(e, index)}
						className={`${tab} ${selected ? tab_on : tab_off} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta`}
					>
						{STATUS[code].label}
						<span className={`${count} ${selected ? count_on : count_off}`}>
							{counts[code] ?? 0}
						</span>
					</button>
				);
			})}
		</div>
	);
}
