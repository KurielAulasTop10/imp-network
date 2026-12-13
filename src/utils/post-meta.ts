export const UNTITLED_POST = "Sem título";

export function getPostTitle(title: string | null | undefined): string {
	return title?.trim() || UNTITLED_POST;
}

export function isFreePost(tags: string[] | undefined): boolean {
	return Boolean(
		tags?.some((tag) => tag.toLocaleLowerCase("pt-BR") === "grátis"),
	);
}
