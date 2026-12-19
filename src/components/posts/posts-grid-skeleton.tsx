import PostCardSkeleton from "@/components/posts/post-card-skeleton";

const SKELETON_KEYS = Array.from({ length: 21 }, (_, i) => `skeleton-${i}`);

export default function PostsGridSkeleton() {
	return (
		<div
			role="status"
			className="grid w-full grid-cols-1 gap-x-5 gap-y-10 md:grid-cols-2 xl:grid-cols-3"
		>
			{SKELETON_KEYS.map((key) => (
				<PostCardSkeleton key={key} />
			))}
			<span className="sr-only">Carregando matérias…</span>
		</div>
	);
}
