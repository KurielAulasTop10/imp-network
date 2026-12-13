"use client";

import { useEffect, useState } from "react";
import { RiSearchLine } from "react-icons/ri";
import PostsGrid from "@/components/posts/PostsGrid";
import PostsGridSkeleton from "@/components/posts/posts-grid-skeleton";
import type { AuthorDocument, PostDocument } from "@/prismicio-types";

const EMPTY_AUTHORS = new Map<string, AuthorDocument>();

interface SearchResponse {
	posts: PostDocument[];
	total: number;
	totalPages: number;
}

export default function SearchContent() {
	const [q] = useState(
		() => new URLSearchParams(window.location.search).get("q")?.trim() ?? "",
	);
	const [currentPage, setCurrentPage] = useState(1);
	const [result, setResult] = useState<SearchResponse | null>(null);
	const [failed, setFailed] = useState(false);

	useEffect(() => {
		if (!q) return;
		const controller = new AbortController();
		setResult(null);
		setFailed(false);
		fetch(`/api/search?q=${encodeURIComponent(q)}&page=${currentPage}`, {
			signal: controller.signal,
		})
			.then((res) => {
				if (!res.ok) throw new Error("search_failed");
				return res.json() as Promise<SearchResponse>;
			})
			.then(setResult)
			.catch((err) => {
				if (err.name !== "AbortError") setFailed(true);
			});
		return () => controller.abort();
	}, [q, currentPage]);

	return (
		<div className="mx-auto mt-10 w-full max-w-350 px-5">
			<h1 className="mb-6 font-bold text-3xl text-ink wrap-anywhere">
				{q ? (
					<>
						Resultados para <span className="text-brand-soft">“{q}”</span>
					</>
				) : (
					"Pesquisar"
				)}
			</h1>

			<form
				action="/search"
				method="get"
				role="search"
				className="mb-8 flex max-w-xl items-center gap-2 border border-rule bg-surface-2 px-3 focus-within:border-brand"
			>
				<RiSearchLine aria-hidden="true" className="size-5 text-ink-2" />
				<input
					type="search"
					name="q"
					defaultValue={q}
					placeholder="Buscar em títulos, textos e categorias"
					aria-label="Pesquisar no site"
					className="h-12 w-full bg-transparent text-ink placeholder:text-ink-2 focus:outline-none"
				/>
				<button
					type="submit"
					className="h-9 shrink-0 cursor-pointer bg-brand-deep px-4 font-semibold text-ink text-sm transition-colors duration-200 ease-out hover:bg-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-soft motion-reduce:transition-none"
				>
					Buscar
				</button>
			</form>

			{!q ? (
				<p className="py-12 text-ink-2">
					Digite um termo para encontrar matérias por título, conteúdo ou
					categoria.
				</p>
			) : failed ? (
				<p className="py-12 text-ink-2">
					Não foi possível buscar agora. Tente novamente em instantes.
				</p>
			) : !result ? (
				<PostsGridSkeleton />
			) : (
				<>
					<p className="mb-6 text-ink-2 text-sm" aria-live="polite">
						{result.total} {result.total === 1 ? "resultado" : "resultados"}
					</p>
					<PostsGrid
						posts={result.posts}
						currentPage={currentPage}
						totalPages={result.totalPages}
						onPageChange={setCurrentPage}
						authorsMap={EMPTY_AUTHORS}
					/>
				</>
			)}
		</div>
	);
}
