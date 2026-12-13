const base =
	'inline-flex items-center gap-2 font-semibold rounded-sm border cursor-pointer ocus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta disabled:opacity-50 disabled:cursor-not-allowed';

const variants = {
	primary: 'bg-terracotta text-on-accent border-transparent hover:bg-clay',
	secondary: 'bg-surface text-ink border-leather hover:bg-linen',
	ghost:
		'bg-transparent text-terracotta border-transparent hover:bg-blush hover:text-clay',
	danger: 'bg-surface text-brick border-brick hover:bg-blush'
};

const sizes = {
	md: 'min-h-11 px-4 text-base',
	sm: 'min-h-9 px-3 text-sm'
};

export default function Button({
	variant = 'primary',
	size = 'md',
	type = 'button',
	className = '',
	children,
	...rest
}) {
	return (
		<button
			type={type}
			className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
			{...rest}
		>
			{children}
		</button>
	);
}
