import React from 'react';

export default function TextField({
	id,
	label,
	hint,
	error,
	className = '',
	...rest
}) {
	const hintId = `${id}-hint`;
	const errorId = `${id}-error`;
	const describedBy =
		[hint && hintId, error && errorId].filter(Boolean).join(' ') || undefined;

	return (
		<div className='flex flex-col gap-2 max-w-xs'>
			<label htmlFor={id} className='text-sm font-medium text-ink'>
				{label}
			</label>

			<input
				id={id}
				aria-describedby={describedBy}
				aria-invalid={error ? true : undefined}
				className={`min-h-11 px-3 text-base bg-surface text-ink border rounded-md placeholder:text-graphite ${error ? 'border-brick' : 'border-leather'} ${className} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta`}
				{...rest}
			/>
			{hint && (
				<p id={hintId} className='text-sm text-graphite'>
					{hint}
				</p>
			)}
			{error && (
				<p id={errorId} className='text-sm text-brick'>
					{error}
				</p>
			)}
		</div>
	);
}
