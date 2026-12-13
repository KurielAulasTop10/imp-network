import type { RichTextField } from "@prismicio/client";
import { slugify } from "@/utils/normalize-text";

export interface PostHeading {
	id: string;
	text: string;
	level: 2 | 3;
}

const LEVELS: Record<string, 2 | 3> = {
	heading1: 2,
	heading2: 2,
	heading3: 3,
};

export function extractHeadings(field: RichTextField) {
	const used = new Map<string, number>();
	const headings: PostHeading[] = [];
	const ids = new Map<object, string>();
	for (const node of field) {
		const level = LEVELS[node.type];
		if (!level || !("text" in node) || !node.text.trim()) continue;
		const base = slugify(node.text) || "secao";
		const count = used.get(base) ?? 0;
		used.set(base, count + 1);
		const id = count ? `${base}-${count + 1}` : base;
		headings.push({ id, text: node.text, level });
		ids.set(node, id);
	}
	return { headings, ids };
}
