export function getAuthorName(uid: string | null | undefined): string {
	return (uid ?? "").replaceAll("-", " ").replace(/\s+/g, " ").trim();
}

const NAME_SUFFIXES = new Set(["jr", "sr", "ii", "iii", "iv"]);

export function getInitials(name: string): string {
	const words = name
		.split(/\s+/)
		.filter((word) => word && !NAME_SUFFIXES.has(word.toLowerCase()));
	if (words.length === 0) return "";
	const first = Array.from(words[0])[0];
	const last = words.length > 1 ? Array.from(words[words.length - 1])[0] : "";
	return `${first}${last}`.toLocaleUpperCase("pt-BR");
}
