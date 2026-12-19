interface PostTagProps {
	tag: string;
	className?: string;
}

export default function PostTag({ tag, className = "" }: PostTagProps) {
	return (
		<span
			className={`clip-pennant inline-block bg-brand py-1 pr-4 pl-2.5 font-medium text-ink text-xs capitalize ${className}`}
		>
			{tag}
		</span>
	);
}
