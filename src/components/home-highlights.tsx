import PostCard from "@/components/posts/PostCard";
import SectionHeading from "@/components/ui/section-heading";
import type { AuthorDocument, PostDocument } from "@/prismicio-types";

interface HomeHighlightsProps {
	posts: PostDocument[];
	authorsMap: Map<string, AuthorDocument>;
}

export default function HomeHighlights({
	posts,
	authorsMap,
}: HomeHighlightsProps) {
	if (posts.length === 0) return null;
	return (
		<section aria-labelledby="mais-destaques" className="flex flex-col gap-5">
			<SectionHeading id="mais-destaques">Mais destaques</SectionHeading>
			<div className="grid grid-cols-1 gap-x-5 gap-y-8 md:grid-cols-3">
				{posts.map((post) => {
					const linked = post.data.author as unknown as AuthorDocument | null;
					const authorData = linked?.uid
						? (authorsMap.get(linked.uid) ?? (linked.data ? linked : null))
						: null;
					return (
						<PostCard key={post.uid} post={post} authorData={authorData} />
					);
				})}
			</div>
		</section>
	);
}
