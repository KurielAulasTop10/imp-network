import type { RichTextField } from "@prismicio/client";

const AD_AFTER_PARAGRAPH = [3, 8];
const MIN_PARAGRAPHS_PER_AD = 5;

export function getAdSlots(field: RichTextField): Map<object, number> {
	const slots = new Map<object, number>();
	const paragraphs = field.filter(
		(n) => n.type === "paragraph" && !n.text.trimStart().startsWith("!"),
	);
	let slot = 0;
	for (const after of AD_AFTER_PARAGRAPH) {
		if (paragraphs.length < after + MIN_PARAGRAPHS_PER_AD - 2) break;
		slots.set(paragraphs[after - 1], slot++);
	}
	return slots;
}
