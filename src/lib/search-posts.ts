import { filter } from "@prismicio/client";
import { CATEGORIES } from "@/constants/categories";
import type { createClient } from "@/prismicio";
import type { PostDocument } from "@/prismicio-types";
import { normalizeText } from "@/utils/normalize-text";

export const SEARCH_PAGE_SIZE = 21;
const FETCH_LIMIT = 100;

export async function searchPosts(
	client: ReturnType<typeof createClient>,
	query: string,
	page: number,
) {
	const options = {
		pageSize: FETCH_LIMIT,
		orderings: [
			{ field: "my.post.data", direction: "desc" as const },
			{ field: "document.first_publication_date", direction: "desc" as const },
		],
		fetchLinks: ["author.avatar", "author.banner", "author.descricao"],
	};
	const key = normalizeText(query);
	const tags = CATEGORIES.filter(
		(c) =>
			normalizeText(c.tag) === key ||
			normalizeText(c.label) === key ||
			normalizeText(c.slug) === key,
	).map((c) => c.tag);

	const [byText, byTag] = await Promise.all([
		client.getByType("post", {
			...options,
			filters: [filter.fulltext("document", query)],
		}),
		tags.length
			? client.getByType("post", {
					...options,
					filters: [filter.any("document.tags", tags)],
				})
			: null,
	]);

	const merged = new Map<string, PostDocument>();
	for (const doc of [...byText.results, ...(byTag?.results ?? [])]) {
		merged.set(doc.id, doc as PostDocument);
	}
	const all = [...merged.values()].sort(
		(a, b) =>
			new Date(b.data.data ?? b.first_publication_date).getTime() -
			new Date(a.data.data ?? a.first_publication_date).getTime(),
	);
	const start = (page - 1) * SEARCH_PAGE_SIZE;
	return {
		posts: all.slice(start, start + SEARCH_PAGE_SIZE),
		total: all.length,
		totalPages: Math.max(1, Math.ceil(all.length / SEARCH_PAGE_SIZE)),
	};
}
