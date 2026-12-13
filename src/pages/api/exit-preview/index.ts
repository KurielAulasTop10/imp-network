import type { APIRoute } from "astro";

export const GET: APIRoute = async () =>
	new Response(null, {
		status: 302,
		headers: {
			Location: "/",
			"Set-Cookie": "astro-preview=; Path=/; Max-Age=0",
		},
	});
