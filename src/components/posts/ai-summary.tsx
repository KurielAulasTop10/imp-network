import type { RichTextField } from "@prismicio/client";
import { PrismicRichText } from "@prismicio/react";
import { RiAiGenerate2, RiArrowDownSLine } from "react-icons/ri";

export default function AiSummary({ field }: { field: RichTextField }) {
	return (
		<details className="group not-prose mb-8 border border-rule border-l-4 border-l-brand bg-surface-2">
			<summary className="flex min-h-12 cursor-pointer list-none items-center gap-3 px-4 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-soft [&::-webkit-details-marker]:hidden">
				<RiAiGenerate2 aria-hidden="true" className="size-5 text-brand-soft" />
				<span className="flex-1 font-semibold text-ink text-sm">
					Resumo por IA
				</span>
				<RiArrowDownSLine
					aria-hidden="true"
					className="size-5 text-ink-2 transition-transform duration-200 ease-out group-open:rotate-180 motion-reduce:transition-none"
				/>
			</summary>
			<div className="border-rule border-t px-4 py-4 text-ink-2 leading-relaxed">
				<PrismicRichText field={field} />
			</div>
		</details>
	);
}
