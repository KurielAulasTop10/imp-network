import AuthorAvatar from "@/components/posts/author-avatar";
import type { AuthorDocument, PostDocument } from "@/prismicio-types";
import { getAuthorName } from "@/utils/author-name";
import { cdn } from "@/utils/cdn";
import { formatPostDate } from "@/utils/format-date";
import { getPostTitle, isFreePost } from "@/utils/post-meta";

const frees: Record<string, string> = {
	"Epic Games": "https://i.ibb.co/Sfz3dsz/JsAPPOC.png",
	Steam: "https://i.ibb.co/jwYJRbs/oEhWYim.png",
	GOG: "https://i.ibb.co/t2NxFCz/u8RRwED.png",
	Ubisoft: "https://i.ibb.co/FLkM0Qc5/image.png",
	"Microsoft Store": "https://i.ibb.co/r6jqsyg/JfegpEx.png",
	Xbox: "https://i.ibb.co/nq3GNMrK/20228.png",
	"PlayStation Store": "https://i.ibb.co/PC0tdw4/qMaP7m0.png",
};

function getFreeSource(title: string): string | null {
	return (
		Object.keys(frees).find((platform) => title.includes(platform)) ?? null
	);
}

interface PostCardProps {
	post: PostDocument;
	authorData: AuthorDocument | null;
}

export default function PostCard({ post, authorData }: PostCardProps) {
	const title = getPostTitle(post.data.titulo);
	const freeSource = isFreePost(post.tags) ? getFreeSource(title) : null;
	const authorName = getAuthorName(authorData?.uid);
	const date = formatPostDate(post.data.data, {
		day: "2-digit",
		month: "short",
		year: "numeric",
	});

	return (
		<a href={`/post/${post.uid}`}>
			<article className="relative rounded-2xl overflow-hidden cursor-pointer transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none hover:scale-105 active:scale-[0.97] bg-surface-2 bg-center bg-no-repeat bg-cover aspect-video shadow-2xl hover:shadow-2xl group">
				<div
					className="absolute inset-0 bg-center bg-cover transition-transform duration-700 group-hover:scale-110"
					style={{
						backgroundImage: `url(${cdn(post.data.cover?.url, 640, 360)})`,
					}}
				/>
				<div className="absolute inset-0 bg-linear-to-t from-black/95 via-black/40 to-transparent" />
				{freeSource && (
					<div className="absolute top-3 left-3 z-10">
						<img
							src={cdn(frees[freeSource], 0, 0)}
							alt={freeSource}
							className="h-12"
							loading="lazy"
						/>
					</div>
				)}
				<div className="absolute bottom-0 left-0 right-0 p-4 z-10 transform transition-transform duration-300 group-hover:translate-y-1">
					<h3 className="text-xl text-white font-bold mb-3 leading-tight group-hover:text-red-400 transition-colors duration-300 line-clamp-2 wrap-anywhere">
						{title}
					</h3>
					{(authorName || date) && (
						<div className="flex items-center gap-3">
							{authorData && (
								<AuthorAvatar
									url={authorData.data?.avatar?.url}
									alt={authorData.data?.avatar?.alt}
									name={authorName}
									size={64}
									className="size-8 border-2 border-white/20 text-xs shadow-md"
								/>
							)}
							<div className="flex-1 min-w-0">
								{authorName && (
									<span className="text-gray-200 text-sm font-medium capitalize block truncate">
										{authorName}
									</span>
								)}
								{date && (
									<p className="text-xs text-gray-300 font-light">{date}</p>
								)}
							</div>
						</div>
					)}
				</div>
				<div className="absolute inset-0 bg-red-500/0 group-hover:bg-red-500/5 transition-all duration-500" />
			</article>
		</a>
	);
}
