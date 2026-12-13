import { RiListUnordered } from "react-icons/ri";
import type { PostHeading } from "@/utils/extract-headings";

export default function PostToc({ headings }: { headings: PostHeading[] }) {
	if (headings.length < 3) return null;

	return (
		<nav
			aria-label="Neste artigo"
			className="my-6 border border-rule bg-surface-2"
		>
			<details className="group" open={headings.length <= 6}>
				<summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 px-4 text-ink text-sm font-semibold uppercase tracking-[0.12em] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-soft [&::-webkit-details-marker]:hidden">
					<RiListUnordered
						aria-hidden="true"
						className="size-4 text-brand-soft"
					/>
					Neste artigo
				</summary>
				<ol className="m-0 flex list-none flex-col border-rule border-t p-0">
					{headings.map((h) => (
						<li key={h.id} className={h.level === 3 ? "pl-4" : undefined}>
							<a
								href={`#${h.id}`}
								className="flex min-h-10 items-center border-transparent border-l-2 px-4 text-ink-2 text-sm transition-colors duration-200 ease-out hover:border-brand hover:text-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-soft motion-reduce:transition-none"
							>
								{h.text}
							</a>
						</li>
					))}
				</ol>
			</details>
		</nav>
	);
}
