import { useMemo, useState } from "react";
import PostsGrid from "@/components/posts/PostsGrid";
import type { AuthorDocument, PostDocument } from "@/prismicio-types";
import { normalizeText } from "@/utils/normalize-text";

const PAGE_SIZE = 21;

export type CategorySort = "recentes" | "antigos";

interface CategoryPageContentProps {
	allPosts: PostDocument[];
	authorsMap: Map<string, AuthorDocument>;
	currentTag: string;
	initialPage?: number;
	initialSort?: CategorySort;
	initialFilter?: string;
}

const chipClass = (active: boolean) =>
	`flex min-h-11 cursor-pointer items-center border px-3 text-sm transition-colors duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-soft motion-reduce:transition-none ${
		active
			? "border-brand-deep bg-brand-deep font-semibold text-ink"
			: "border-rule text-ink-2 hover:border-brand hover:text-ink"
	}`;

export default function CategoryPageContent({
	allPosts,
	authorsMap,
	currentTag,
	initialPage = 1,
	initialSort = "recentes",
	initialFilter = "",
}: CategoryPageContentProps) {
	const [currentPage, setCurrentPage] = useState(initialPage);
	const [sort, setSort] = useState<CategorySort>(initialSort);
	const [filter, setFilter] = useState(initialFilter);

	const relatedTags = useMemo(() => {
		const counts = new Map<string, number>();
		const own = normalizeText(currentTag);
		for (const post of allPosts)
			for (const tag of post.tags)
				if (normalizeText(tag) !== own)
					counts.set(tag, (counts.get(tag) ?? 0) + 1);
		return [...counts.entries()]
			.sort((a, b) => b[1] - a[1])
			.slice(0, 8)
			.map(([tag]) => tag);
	}, [allPosts, currentTag]);

	const visible = useMemo(() => {
		const filtered = filter
			? allPosts.filter((p) => p.tags.includes(filter))
			: allPosts;
		return sort === "antigos" ? [...filtered].reverse() : filtered;
	}, [allPosts, filter, sort]);

	const totalPages = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
	const page = Math.min(currentPage, totalPages);
	const posts = visible.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

	const syncUrl = (next: {
		page: number;
		sort: CategorySort;
		filter: string;
	}) => {
		const params = new URLSearchParams();
		if (next.page > 1) params.set("page", String(next.page));
		if (next.sort !== "recentes") params.set("ordem", next.sort);
		if (next.filter) params.set("tag", next.filter);
		const qs = params.toString();
		history.replaceState(
			null,
			"",
			`${window.location.pathname}${qs ? `?${qs}` : ""}`,
		);
	};

	const update = (
		next: Partial<{ page: number; sort: CategorySort; filter: string }>,
	) => {
		const merged = { page, sort, filter, ...next };
		if (next.sort !== undefined || next.filter !== undefined) merged.page = 1;
		setCurrentPage(merged.page);
		setSort(merged.sort);
		setFilter(merged.filter);
		syncUrl(merged);
	};

	return (
		<div className="flex flex-col gap-6">
			<div className="flex flex-wrap items-center justify-between gap-4">
				{relatedTags.length > 0 && (
					<ul className="flex flex-wrap gap-2" aria-label="Filtrar por tag">
						<li>
							<button
								type="button"
								aria-pressed={!filter}
								onClick={() => update({ filter: "" })}
								className={chipClass(!filter)}
							>
								Todas
							</button>
						</li>
						{relatedTags.map((tag) => (
							<li key={tag}>
								<button
									type="button"
									aria-pressed={filter === tag}
									onClick={() => update({ filter: tag })}
									className={`${chipClass(filter === tag)} capitalize`}
								>
									{tag}
								</button>
							</li>
						))}
					</ul>
				)}
				<label className="ml-auto flex items-center gap-2 text-ink-2 text-sm">
					Ordenar
					<select
						value={sort}
						onChange={(e) => update({ sort: e.target.value as CategorySort })}
						className="h-11 border border-rule bg-surface-2 px-3 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-soft"
					>
						<option value="recentes">Mais recentes</option>
						<option value="antigos">Mais antigas</option>
					</select>
				</label>
			</div>

			<PostsGrid
				posts={posts}
				currentPage={page}
				totalPages={totalPages}
				onPageChange={(p) => update({ page: p })}
				authorsMap={authorsMap}
			/>
		</div>
	);
}
