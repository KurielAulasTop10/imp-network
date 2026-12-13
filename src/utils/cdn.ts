export const IMAGE_PLACEHOLDER =
	"data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";

export function cdn(
	url: string | null | undefined,
	width: number,
	height: number,
) {
	try {
		const urlObj = new URL(url ?? "");
		return `https://wsrv.nl/?url=${encodeURIComponent(`${urlObj.protocol}//${urlObj.host}${urlObj.pathname}`)}&output=webp&w=${width}&h=${height}&q=70&fit=cover`;
	} catch {
		return IMAGE_PLACEHOLDER;
	}
}
