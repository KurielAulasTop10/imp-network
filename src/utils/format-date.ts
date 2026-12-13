export function formatPostDate(
	value: string | null | undefined,
	options: Intl.DateTimeFormatOptions,
): string | null {
	if (!value) return null;
	const date = new Date(value);
	if (Number.isNaN(date.getTime()) || date.getUTCFullYear() <= 1970) {
		return null;
	}
	return date.toLocaleDateString("pt-BR", options);
}
