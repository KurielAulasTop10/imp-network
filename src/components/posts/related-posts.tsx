import PostCard from "@/components/posts/PostCard";
import type { AuthorDocument, PostDocument } from "@/prismicio-types";

export default function RelatedPosts({ posts }: { posts: PostDocument[] }) {
	if (!posts.length) return null;

	return (
		<section aria-labelledby="leia-tambem" className="w-full">
			<h2
				id="leia-tambem"
				className="mb-4 border-rule border-b pb-2 font-semibold text-brand-soft text-xs uppercase tracking-[0.14em]"
			>
				Leia também
			</h2>
			<div className="grid grid-cols-1 gap-4 md:grid-cols-3">
				{posts.map((post) => {
					const linked = post.data.author as unknown as AuthorDocument | null;
					return (
						<PostCard
							key={post.uid}
							post={post}
							authorData={linked?.uid && linked.data ? linked : null}
						/>
					);
				})}
			</div>
		</section>
	);
}
