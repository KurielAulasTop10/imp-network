import type { createClient } from "@/prismicio";
import type { PostDocument } from "@/prismicio-types";

export const GRID_SIZE = 21;

export async function getPostsWindow(
	client: ReturnType<typeof createClient>,
	page: number,
) {
	const options = {
		pageSize: GRID_SIZE,
		orderings: [
			{ field: "my.post.data", direction: "desc" as const },
			{ field: "document.first_publication_date", direction: "desc" as const },
		],
		fetchLinks: ["author.avatar", "author.banner", "author.descricao"],
	};
	const [first, second] = await Promise.all([
		client.getByType("post", { ...options, page }),
		client.getByType("post", { ...options, page: page + 1 }),
	]);
	return {
		posts: [...first.results, ...second.results] as PostDocument[],
		totalPages: Math.max(
			1,
			Math.ceil((first.total_results_size - 1) / GRID_SIZE),
		),
	};
}
