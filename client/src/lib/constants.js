import { Bookmark, BookOpen, Check, Pause } from 'lucide-react';

export const STATUS = {
	want_to_read: {
		label: 'Want to Read',
		icon: Bookmark,
		classes: 'bg-status-want-bg text-status-want-fg'
	},

	reading: {
		label: 'Reading',
		icon: BookOpen,
		classes: 'bg-status-reading-bg text-status-reading-fg'
	},

	finished: {
		label: 'Finished',
		icon: Check,
		classes: 'bg-status-finished-bg text-status-finished-fg'
	},

	did_not_finish: {
		label: 'Did Not Finish',
		icon: Pause,
		classes: 'bg-status-dnf-bg text-status-dnf-fg'
	}
};

export const STATUS_ORDER = [
	'reading',
	'want_to_read',
	'finished',
	'did_not_finish'
];
