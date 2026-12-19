import { FREE_SOURCES } from "@/constants/free-sources";
import { isFreePost } from "@/utils/post-meta";

export function getFreeSource(
	title: string,
	tags: string[] | undefined,
): { name: string; logo: string } | null {
	if (!isFreePost(tags)) return null;
	const name = Object.keys(FREE_SOURCES).find((platform) =>
		title.includes(platform),
	);
	return name ? { name, logo: FREE_SOURCES[name] } : null;
}
