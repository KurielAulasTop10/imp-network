import { asHTML, type RichTextField } from "@prismicio/client";
import { ICON_PATHS } from "@/constants/icon-paths";
import { cdn } from "@/utils/cdn";

interface Options {
	headingIds: Map<object, string>;
	adSlots: Map<object, number>;
	adsHtml: (slot: number) => string;
	isFree: boolean;
}

const escapeHtml = (value: string) =>
	value
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;");

const icon = (name: keyof typeof ICON_PATHS, cls: string) =>
	`<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" class="${cls}"><path d="${ICON_PATHS[name]}"></path></svg>`;

const lightbox = (src: string, alt: string, thumb: string) =>
	`<button type="button" data-lightbox="${escapeHtml(src)}" data-alt="${escapeHtml(alt)}" class="my-6 block w-full cursor-pointer overflow-hidden rounded-md"><img src="${escapeHtml(thumb)}" alt="${escapeHtml(alt)}" class="h-auto w-full transition-opacity duration-500 hover:opacity-90" loading="lazy" /></button>`;

export function renderPostHtml(field: RichTextField, opts: Options) {
	const { headingIds, adSlots, adsHtml, isFree } = opts;
	const heading = (
		tag: string,
		cls: string,
		node: object,
		children: string,
	) => {
		const id = headingIds.get(node);
		return `<${tag}${id ? ` id="${id}"` : ""} class="${cls}">${children}</${tag}>`;
	};

	return (
		asHTML(field, {
			serializer: {
				heading1: ({ node, children }) =>
					heading(
						"h2",
						"text-3xl font-bold mt-8 mb-4 text-ink border-b-2 border-brand pb-2 scroll-mt-28",
						node,
						children,
					),
				heading2: ({ node, children }) =>
					heading(
						"h2",
						"text-3xl font-bold mt-6 mb-3 text-ink scroll-mt-28",
						node,
						children,
					),
				heading3: ({ node, children }) =>
					heading(
						"h3",
						"text-2xl font-bold mt-5 mb-3 text-ink scroll-mt-28",
						node,
						children,
					),
				heading4: ({ children }) =>
					`<h4 class="text-xl font-bold mt-4 mb-2 text-ink">${children}</h4>`,
				paragraph: ({ node, children }) => {
					const text = node.text;
					const rest = (prefix: string) =>
						text.slice(prefix.length).replace(/^ /, "");
					if (text.startsWith("!vid"))
						return `<video src="${escapeHtml(rest("!vid"))}" controls class="rounded-md w-full aspect-video my-6"></video>`;
					if (text.startsWith("!gif")) {
						const src = rest("!gif");
						return lightbox(src, "GIF", src);
					}
					if (text.startsWith("!aud"))
						return `<audio controls autoplay loop class="w-full rounded-lg my-4" controlslist="noplaybackrate nodownload"><source src="${escapeHtml(rest("!aud"))}" /></audio>`;
					if (text.startsWith("!warn"))
						return `<div class="flex items-start gap-3 p-4 my-4 bg-yellow-900/30 border-l-4 border-yellow-500 rounded-r-lg">${icon("AlertLine", "text-yellow-400 size-5 mt-0.5 shrink-0")}<p class="text-yellow-200">${escapeHtml(rest("!warn"))}</p></div>`;
					if (text.startsWith("!spoiler"))
						return `<span class="bg-rule text-rule hover:text-ink px-2 py-1 rounded-md transition-colors duration-150 ease-out motion-reduce:transition-none cursor-pointer">${escapeHtml(rest("!spoiler"))}</span>`;
					const slot = adSlots.get(node);
					const ad = slot === undefined ? "" : adsHtml(slot);
					return `<div class="my-4"><p class="leading-relaxed">${children}</p>${ad ? `<div class="mt-4">${ad}</div>` : ""}</div>`;
				},
				preformatted: ({ node }) =>
					`<div class="relative bg-surface-2 border border-rule p-6 rounded-md my-6 overflow-hidden">${icon("DoubleQuotesR", "absolute top-2 left-2 w-12 h-12 text-rule opacity-50")}<blockquote class="relative z-10 text-ink font-mono text-sm leading-relaxed">${escapeHtml(node.text)}</blockquote></div>`,
				embed: ({ node }) => {
					const url = node.oembed.embed_url;
					if (url.includes("youtube.com") || url.includes("youtu.be"))
						return `<div class="my-6 rounded-md overflow-hidden"><iframe src="${escapeHtml(url.replace("watch?v=", "embed/").replace("youtu.be", "youtube.com/embed"))}" width="100%" height="100%" title="${escapeHtml(String(node.oembed.title ?? ""))}" class="aspect-video" loading="lazy"></iframe></div>`;
					return `<div class="w-full flex items-center justify-center my-6">${node.oembed.html ?? ""}</div>`;
				},
				image: ({ node }) =>
					lightbox(
						cdn(node.url, 1920, 0),
						node.alt ?? "",
						cdn(node.url, 1920, 0),
					),
				hyperlink: ({ node, children }) => {
					const url = "url" in node.data ? (node.data.url ?? "") : "";
					const external = !url.includes("imperionetwork.fr");
					const cls = isFree
						? "inline-flex items-center gap-2 bg-brand-deep hover:bg-brand text-ink px-4 py-2 rounded-md font-medium transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none"
						: "text-brand-soft hover:text-ink font-medium border-b-2 border-brand hover:border-ink transition-colors duration-200 motion-reduce:transition-none";
					return `<a href="${escapeHtml(url)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ""} class="${cls}">${isFree ? icon("ExternalLinkLine", "size-4") : ""}${children}</a>`;
				},
				list: ({ children }) =>
					`<ul class="list-disc ml-6 space-y-2 my-4 text-ink-2">${children}</ul>`,
				oList: ({ children }) =>
					`<ol class="list-decimal ml-6 space-y-2 my-4 text-ink-2">${children}</ol>`,
			},
		}) ?? ""
	);
}

export function renderAdHtml(ad: {
	data: { link: { url?: string }; imagem: { url?: string } };
}) {
	return `<a href="${escapeHtml(ad.data.link?.url ?? "")}" target="_blank" rel="noopener noreferrer" class="mb-3 block"><img src="${escapeHtml(cdn(ad.data.imagem?.url, 0, 0))}" alt="ANÚNCIO" class="w-full object-center rounded-md" loading="lazy" /></a>`;
}
