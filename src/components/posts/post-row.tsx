import PostTag from "@/components/posts/post-tag";
import type { AuthorDocument, PostDocument } from "@/prismicio-types";
import { getAuthorName } from "@/utils/author-name";
import { cdn } from "@/utils/cdn";
import { formatPostDate } from "@/utils/format-date";
import { getFreeSource } from "@/utils/free-source";
import { getPostTitle } from "@/utils/post-meta";

interface PostRowProps {
	post: PostDocument;
	authorData: AuthorDocument | null;
}

export default function PostRow({ post, authorData }: PostRowProps) {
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
			className="group flex gap-4 border-rule border-b pb-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-soft"
		>
			<div className="clip-bevel relative aspect-video w-40 shrink-0 self-start overflow-hidden bg-surface-2 sm:w-64">
				<img
					src={cdn(post.data.cover?.url, 480, 270)}
					alt=""
					loading="lazy"
					className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
				/>
				{freeSource && (
					<img
						src={cdn(freeSource.logo, 0, 0)}
						alt={freeSource.name}
						className="absolute right-2 bottom-2 h-7"
						loading="lazy"
					/>
				)}
			</div>
			<div className="flex min-w-0 flex-1 flex-col items-start gap-2">
				{tag && <PostTag tag={tag} />}
				<h3 className="line-clamp-3 wrap-anywhere font-semibold text-ink text-lg leading-snug sm:text-2xl transition-colors duration-200 group-hover:text-brand-soft motion-reduce:transition-none">
					{title}
				</h3>
				<p className="mt-auto flex w-full items-center justify-between gap-3 text-ink-2 text-sm">
					{authorName && (
						<span className="truncate capitalize">{authorName}</span>
					)}
					{date && (
						<time className="ml-auto shrink-0 tabular-nums">{date}</time>
					)}
				</p>
			</div>
		</a>
	);
}
