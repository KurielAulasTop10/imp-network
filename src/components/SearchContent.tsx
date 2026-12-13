"use client";

import { filter } from "@prismicio/client";
import { useEffect, useState } from "react";
import PostsGrid from "@/components/posts/PostsGrid";
import PostsGridSkeleton from "@/components/posts/posts-grid-skeleton";
import { createClient } from "@/prismicio";
import type { AuthorDocument, PostDocument } from "@/prismicio-types";

const PAGE_SIZE = 21;

export default function SearchContent() {
	const [currentPage, setCurrentPage] = useState<number>(1);
	const [posts, setPosts] = useState<PostDocument[]>([]);
	const [totalPages, setTotalPages] = useState(1);
	const [loading, setLoading] = useState(true);
	const [authorsMap, setAuthorsMap] = useState<Map<string, AuthorDocument>>(
		new Map(),
	);

	const searchParams = new URLSearchParams(
		typeof window !== "undefined" ? window.location.search : "",
	);
	const q = searchParams.get("q")?.trim() || null;

	useEffect(() => {
		if (!q) {
			setPosts([]);
			setTotalPages(1);
			setLoading(false);
			return;
		}

		let cancelled = false;
		setLoading(true);
		const fetchPosts = async () => {
			const client = createClient();
			const [results, authors] = await Promise.all([
				client.getByType("post", {
					page: currentPage,
					pageSize: PAGE_SIZE,
					orderings: { field: "my.post.data", direction: "desc" },
					filters: [filter.fulltext("my.post.titulo", q)],
					fetchLinks: ["author.avatar", "author.banner", "author.descricao"],
				}),
				client.getAllByType("author"),
			]);
			if (cancelled) return;
			setPosts(results.results as PostDocument[]);
			setTotalPages(Math.max(1, results.total_pages));
			setAuthorsMap(
				new Map(
					authors
						.filter((a): a is typeof a & { uid: string } => a.uid !== null)
						.map((a) => [a.uid, a as unknown as AuthorDocument]),
				),
			);
			setLoading(false);
		};

		fetchPosts().catch(() => {
			if (cancelled) return;
			setPosts([]);
			setLoading(false);
		});
		return () => {
			cancelled = true;
		};
	}, [q, currentPage]);

	if (loading) {
		return (
			<div className="mt-10 px-5">
				<PostsGridSkeleton />
			</div>
		);
	}

	if (!q) {
		return (
			<p className="mt-10 px-5 py-16 text-center text-ink-2">
				Digite um termo na busca para encontrar matérias.
			</p>
		);
	}

	return (
		<div className="mt-10 px-5">
			<PostsGrid
				posts={posts}
				currentPage={currentPage}
				totalPages={totalPages}
				onPageChange={setCurrentPage}
				authorsMap={authorsMap}
			/>
		</div>
	);
}
