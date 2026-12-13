import PostCardSkeleton from "@/components/posts/post-card-skeleton";
import type { AuthorDocument, PostDocument } from "@/prismicio-types";
import { cdn } from "@/utils/cdn";

const frees: Record<string, string> = {
	"Epic Games": "https://i.ibb.co/Sfz3dsz/JsAPPOC.png",
	Steam: "https://i.ibb.co/jwYJRbs/oEhWYim.png",
	GOG: "https://i.ibb.co/t2NxFCz/u8RRwED.png",
	Ubisoft: "https://i.ibb.co/FLkM0Qc5/image.png",
	"Microsoft Store": "https://i.ibb.co/r6jqsyg/JfegpEx.png",
	Xbox: "https://i.ibb.co/nq3GNMrK/20228.png",
	"PlayStation Store": "https://i.ibb.co/PC0tdw4/qMaP7m0.png",
};

function getFreeSource(title: string): keyof typeof frees {
	const platforms = Object.keys(frees);
	for (const platform of platforms) {
		if (title.includes(platform)) {
			return platform as keyof typeof frees;
		}
	}
	return "GOG";
}

interface PostCardProps {
	post: PostDocument;
	authorData: AuthorDocument | null;
}

export default function PostCard({ post, authorData }: PostCardProps) {
	if (!authorData) {
		return <PostCardSkeleton />;
	}

	return (
		<a href={`/post/${post.uid}`}>
			<article className="relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 transform hover:scale-105 bg-center bg-no-repeat bg-cover aspect-video shadow-2xl hover:shadow-2xl group">
				<div
					className="absolute inset-0 bg-center bg-cover transition-transform duration-700 group-hover:scale-110"
					style={{
						backgroundImage: `url(${cdn(post.data.cover.url as string, 640, 360)})`,
					}}
				/>
				<div className="absolute inset-0 bg-linear-to-t from-black/95 via-black/40 to-transparent" />
				{post.tags.includes("Grátis") && (
					<div className="absolute top-3 left-3 z-10">
						<img
							src={cdn(frees[getFreeSource(post.data.titulo as string)], 0, 0)}
							alt="Logo"
							className="h-12"
							loading="lazy"
						/>
					</div>
				)}
				<div className="absolute bottom-0 left-0 right-0 p-4 z-10 transform transition-transform duration-300 group-hover:translate-y-1">
					<h3 className="text-xl text-white font-bold mb-3 leading-tight group-hover:text-red-400 transition-colors duration-300 line-clamp-2">
						{post.data.titulo}
					</h3>
					<div className="flex items-center gap-3">
						<img
							src={cdn(authorData?.data.avatar.url as string, 32, 32)}
							className="rounded-full w-8 h-8 border-2 border-white/20 shadow-md"
							alt={authorData?.data.avatar.alt || ""}
							loading="lazy"
						/>
						<div className="flex-1 min-w-0">
							<span className="text-gray-200 text-sm font-medium capitalize block truncate">
								{authorData?.uid.replaceAll("-", " ")}
							</span>
							<p className="text-xs text-gray-300 font-light">
								{new Date(`${post.data.data}`).toLocaleDateString("pt-BR", {
									day: "2-digit",
									month: "short",
									year: "numeric",
								})}
							</p>
						</div>
					</div>
				</div>
				<div className="absolute inset-0 bg-red-500/0 group-hover:bg-red-500/5 transition-all duration-500" />
			</article>
		</a>
	);
}
