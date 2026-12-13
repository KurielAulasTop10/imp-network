import { useState } from "react";
import CategoryList from "@/components/CategoryList";
import CategoryPageContent from "@/components/CategoryPageContent";
import PostPageContent from "@/components/PostPageContent";
import AuthorBox from "@/components/posts/AuthorBox";
import {
	BREAK_STATES,
	type BreakState,
	DEMO_ARTICLE,
	DEMO_AUTHORS,
	DEMO_POSTS,
	manyPosts,
	WORST_ARTICLE,
	WORST_AUTHORS,
	WORST_POSTS,
} from "@/constants/break-ui-fixtures";
import type { AuthorDocument } from "@/prismicio-types";

function readState(): BreakState {
	const value = new URLSearchParams(window.location.search).get("data");
	return BREAK_STATES.some((s) => s.id === value)
		? (value as BreakState)
		: "demo";
}

function buildData(state: BreakState) {
	const worst = state !== "demo";
	const authors = worst ? WORST_AUTHORS : DEMO_AUTHORS;
	const posts =
		state === "demo"
			? DEMO_POSTS
			: state === "worst"
				? WORST_POSTS
				: state === "empty"
					? []
					: state === "one"
						? WORST_POSTS.slice(0, 1)
						: manyPosts();
	const article = worst ? WORST_ARTICLE : DEMO_ARTICLE;
	return {
		posts,
		article,
		authors,
		authorsMap: new Map(
			authors.map((a) => [a.uid as string, a as AuthorDocument]),
		),
	};
}

export default function BreakUiPreview() {
	const [state, setState] = useState<BreakState>(readState);
	const { posts, article, authors, authorsMap } = buildData(state);

	const select = (next: BreakState) => {
		const url = new URL(window.location.href);
		url.searchParams.set("data", next);
		window.history.replaceState(null, "", url);
		setState(next);
	};

	return (
		<div key={state} className="px-2 pb-24 md:px-5">
			<section className="mt-8">
				<h2 className="mb-3 text-sm text-gray-400">CategoryList</h2>
				<CategoryList categories={article.tags} />
			</section>
			<section className="mt-8">
				<h2 className="mb-3 text-sm text-gray-400">PostsGrid / PostCard</h2>
				<CategoryPageContent allPosts={posts} authorsMap={authorsMap} />
			</section>
			<section className="mt-8">
				<h2 className="mb-3 text-sm text-gray-400">AuthorBox</h2>
				<div className="grid gap-6">
					{authors.map((a) => (
						<AuthorBox key={a.uid} uid={a.uid as string} data={a.data} />
					))}
				</div>
			</section>
			<section className="mt-8">
				<h2 className="mb-3 text-sm text-gray-400">PostPageContent</h2>
				<PostPageContent article={article} author={authors[0]} adsSorted={[]} />
			</section>
			<div
				role="radiogroup"
				aria-label="Dataset"
				style={{
					position: "fixed",
					bottom: 12,
					left: "50%",
					transform: "translateX(-50%)",
					zIndex: 2147483647,
					display: "flex",
					gap: 2,
					padding: 3,
					background: "#d1d5db",
					borderRadius: 8,
					fontFamily: "system-ui, sans-serif",
					fontSize: 12,
				}}
			>
				{BREAK_STATES.map((s) => (
					<button
						key={s.id}
						type="button"
						role="radio"
						aria-checked={state === s.id}
						onClick={() => select(s.id)}
						style={{
							padding: "5px 10px",
							border: 0,
							borderRadius: 6,
							cursor: "pointer",
							whiteSpace: "nowrap",
							color: "#111",
							background: state === s.id ? "#fff" : "transparent",
						}}
					>
						{s.label}
					</button>
				))}
			</div>
		</div>
	);
}
