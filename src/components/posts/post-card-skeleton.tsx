export default function PostCardSkeleton() {
	return (
		<div aria-hidden="true" className="flex w-full flex-col gap-3">
			<div className="clip-bevel aspect-video w-full animate-pulse bg-surface-2 motion-reduce:animate-none" />
			<div className="h-5 w-11/12 animate-pulse bg-surface-2 motion-reduce:animate-none" />
			<div className="h-5 w-2/3 animate-pulse bg-surface-2 motion-reduce:animate-none" />
		</div>
	);
}
