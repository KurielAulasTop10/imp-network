import PostTag from "@/components/posts/post-tag";
import type { PostDocument } from "@/prismicio-types";
import { cdn } from "@/utils/cdn";
import { formatPostDate } from "@/utils/format-date";
import { getPostTitle } from "@/utils/post-meta";

interface NewsCarouselProps {
	posts: PostDocument[];
}

export default function NewsCarousel({ posts }: NewsCarouselProps) {
	const post = posts[0];
	if (!post) return null;
	const tag = post.tags[0];
	const date = formatPostDate(post.data.data, {
		day: "2-digit",
		month: "long",
		year: "numeric",
	});

	return (
		<a
			href={`/post/${post.uid}`}
			className="group relative block w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-soft"
		>
			<div className="clip-crown relative aspect-4/3 w-full overflow-hidden bg-surface-2 [--crown:20px] sm:aspect-16/10 md:aspect-21/9 md:[--crown:36px]">
				<img
					src={cdn(post.data.cover?.url, 1920, 1080)}
					alt=""
					fetchPriority="high"
					className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
				/>
				<div className="absolute inset-0 bg-linear-to-t from-surface via-surface/50 to-transparent" />
				<div className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-3 p-5 md:p-10">
					{tag && <PostTag tag={tag} className="-ml-5 md:-ml-10" />}
					<h2 className="line-clamp-3 max-w-4xl wrap-anywhere font-bold text-3xl text-ink leading-tight transition-colors duration-200 group-hover:text-brand-soft md:text-5xl motion-reduce:transition-none">
						{getPostTitle(post.data.titulo)}
					</h2>
					{date && <time className="text-ink-2 text-sm">{date}</time>}
				</div>
			</div>
		</a>
	);
}
