export default function PostCardSkeleton() {
	return (
		<div
			aria-hidden="true"
			className="relative aspect-video w-full animate-pulse overflow-hidden rounded-2xl border border-rule bg-surface-2 motion-reduce:animate-none"
		>
			<div className="absolute inset-0 bg-linear-to-t from-surface via-surface/40 to-transparent" />
			<div className="absolute right-0 bottom-0 left-0 flex flex-col gap-3 p-4">
				<div className="flex flex-col gap-2">
					<div className="h-5 w-11/12 rounded-sm bg-rule" />
					<div className="h-5 w-2/3 rounded-sm bg-rule" />
				</div>
				<div className="flex items-center gap-3">
					<div className="size-8 shrink-0 rounded-full bg-rule" />
					<div className="flex flex-col gap-1.5">
						<div className="h-3 w-28 rounded-sm bg-rule" />
						<div className="h-2.5 w-20 rounded-sm bg-rule-soft" />
					</div>
				</div>
			</div>
		</div>
	);
}
