import AuthorAvatar from "@/components/posts/author-avatar";
import PostTag from "@/components/posts/post-tag";
import type { AuthorDocument, PostDocument } from "@/prismicio-types";
import { getAuthorName } from "@/utils/author-name";
import { cdn } from "@/utils/cdn";
import { formatPostDate } from "@/utils/format-date";
import { getFreeSource } from "@/utils/free-source";
import { getPostTitle } from "@/utils/post-meta";

interface PostCardProps {
	post: PostDocument;
	authorData: AuthorDocument | null;
}

export default function PostCard({ post, authorData }: PostCardProps) {
	const title = getPostTitle(post.data.titulo);
	const freeSource = getFreeSource(title, post.tags);
	const authorName = getAuthorName(authorData?.uid);
	const tag = post.tags[0];
	const date = formatPostDate(post.data.data, {
		day: "2-digit",
		month: "short",
		year: "numeric",
	});

	return (
		<a
			href={`/post/${post.uid}`}
			className="group block h-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-soft"
		>
			<article className="flex h-full flex-col gap-3">
				<div className="clip-bevel relative aspect-video overflow-hidden bg-surface-2">
					<img
						src={cdn(post.data.cover?.url, 640, 360)}
						alt=""
						loading="lazy"
						className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
					/>
					{tag && <PostTag tag={tag} className="absolute top-3 left-0" />}
					{freeSource && (
						<img
							src={cdn(freeSource.logo, 0, 0)}
							alt={freeSource.name}
							className="absolute right-3 bottom-3 h-10"
							loading="lazy"
						/>
					)}
				</div>
				<h3 className="line-clamp-3 wrap-anywhere font-semibold text-ink text-lg leading-snug transition-colors duration-200 group-hover:text-brand-soft motion-reduce:transition-none">
					{title}
				</h3>
				{(authorName || date) && (
					<div className="mt-auto flex items-center justify-between gap-3 text-ink-2 text-sm">
						{authorData && (
							<span className="flex min-w-0 items-center gap-2">
								<AuthorAvatar
									url={authorData.data?.avatar?.url}
									alt={authorData.data?.avatar?.alt}
									name={authorName}
									size={64}
									className="size-6 text-[0.65rem]"
								/>
								<span className="truncate capitalize">{authorName}</span>
							</span>
						)}
						{date && (
							<time className="ml-auto shrink-0 tabular-nums">{date}</time>
						)}
					</div>
				)}
			</article>
		</a>
	);
}
