import type { PostDocument } from "@/prismicio-types";
import { cdn } from "@/utils/cdn";
import { getPostTitle } from "@/utils/post-meta";

interface NewsCarouselProps {
	posts: PostDocument[];
}

export default function NewsCarousel({ posts }: NewsCarouselProps) {
	const post = posts[0];
	if (!post) return null;

	return (
		<a
			href={`/post/${post.uid}`}
			className="group relative mb-4 block h-96 w-full overflow-hidden rounded-md bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-soft md:h-150"
		>
			<div
				className="absolute inset-0 bg-center bg-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
				style={{
					backgroundImage: `url(${cdn(post.data.cover?.url, 1920, 1080)})`,
				}}
			/>
			<div className="absolute inset-0 bg-linear-to-t from-surface/95 via-surface/40 to-transparent" />
			<div className="relative z-10 flex h-full flex-col justify-end p-6 md:p-12">
				<div className="max-w-4xl space-y-4">
					<span className="inline-block bg-brand-deep px-3 py-1 font-semibold text-ink text-xs uppercase tracking-[0.14em]">
						Destaque
					</span>
					<h2 className="wrap-anywhere line-clamp-3 font-bold text-3xl text-ink leading-tight transition-colors duration-300 group-hover:text-brand-soft md:text-5xl lg:text-6xl motion-reduce:transition-none">
						{getPostTitle(post.data.titulo)}
					</h2>
				</div>
			</div>
		</a>
	);
}
