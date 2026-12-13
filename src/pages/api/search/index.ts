import type { APIRoute } from "astro";
import { searchPosts } from "@/lib/search-posts";
import { createClient } from "@/prismicio";

const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), {
		status,
		headers: {
			"Content-Type": "application/json",
			"Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
		},
	});

export const GET: APIRoute = async ({ url }) => {
	const q = url.searchParams.get("q")?.trim().slice(0, 100) ?? "";
	const page = Math.max(1, Number(url.searchParams.get("page")) || 1);
	if (!q) return json({ posts: [], total: 0, totalPages: 1 });

	try {
		return json(await searchPosts(createClient(), q, page));
	} catch {
		return json({ error: "search_failed" }, 502);
	}
};
