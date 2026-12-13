import type { APIRoute } from "astro";
import { GRID_SIZE, getPostsWindow } from "@/lib/posts-page";
import { createClient } from "@/prismicio";

export const GET: APIRoute = async ({ url }) => {
	const page = Math.max(1, Number(url.searchParams.get("page") || "1"));

	const { posts, totalPages } = await getPostsWindow(createClient(), page);

	return new Response(
		JSON.stringify({
			posts: posts.slice(1, GRID_SIZE + 1),
			totalPages,
		}),
		{
			headers: {
				"Content-Type": "application/json",
				"Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
			},
		},
	);
};
