import { CATEGORIES, type Category } from "@/constants/categories";
import { normalizeText } from "@/utils/normalize-text";

export function findCategory(value: string): Category | undefined {
	const key = normalizeText(value);
	return CATEGORIES.find(
		(c) => normalizeText(c.slug) === key || normalizeText(c.tag) === key,
	);
}
