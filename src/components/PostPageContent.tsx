import { PrismicRichText } from "@prismicio/react";
import { useEffect, useMemo, useState } from "react";
import {
	RiAlertLine,
	RiDoubleQuotesR,
	RiExternalLinkLine,
} from "react-icons/ri";
import CategoryList from "@/components/CategoryList";
import Ad from "@/components/posts/Ad";
import AuthorBox from "@/components/posts/AuthorBox";
import AiSummary from "@/components/posts/ai-summary";
import PostToc from "@/components/posts/post-toc";
import RatingSeal from "@/components/posts/rating-seal";
import ReadingProgress from "@/components/posts/reading-progress";
import RelatedPosts from "@/components/posts/related-posts";
import ShareButtons from "@/components/posts/share-buttons";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { getAdSlots } from "@/utils/ad-slots";
import { cdn } from "@/utils/cdn";
import { extractHeadings } from "@/utils/extract-headings";
import { formatPostDate } from "@/utils/format-date";
import { getPostTitle, isFreePost } from "@/utils/post-meta";
import { calculateReadingTime } from "@/utils/reading-time";

const RATING_ICONS: Record<string, string> = {
	Feliz: "text-green-500",
	Mediano: "text-yellow-500",
	Desiludido: "text-red-500",
};

export default function PostPageContent({
	article,
	author,
	adsSorted,
	related = [],
	url,
}: any) {
	const [timeZone, setTimeZone] = useState("UTC");
	useEffect(() => {
		setTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone);
	}, []);

	const readingTime = calculateReadingTime(article.data.editor);
	const reviewWithSteamPage = article.data.review?.[0] || {};
	const isFree = isFreePost(article.tags);
	const title = getPostTitle(article.data.titulo);
	const publishedAt = formatPostDate(article.data?.data, {
		day: "2-digit",
		month: "long",
		year: "numeric",
		hour: "numeric",
		minute: "numeric",
		hourCycle: "h23",
		timeZone,
	});
	const rating = reviewWithSteamPage.rating as string | undefined;
	const { headings, ids: headingIds } = useMemo(
		() => extractHeadings(article.data.editor),
		[article.data.editor],
	);
	const adSlots = useMemo(
		() => getAdSlots(article.data.editor),
		[article.data.editor],
	);

	return (
		<>
			<ReadingProgress targetId="post-article" />
			<article
				id="post-article"
				className={cn(
					"flex flex-col w-full max-w-full md:w-[75vw] mx-auto my-8 px-4 lg:px-0",
				)}
			>
				<div>
					<div className="flex flex-col items-center gap-6 mb-8">
						<CategoryList categories={article.tags} />
						<h1 className="text-3xl lg:text-5xl font-bold text-center leading-tight text-ink wrap-anywhere max-w-full">
							{title}
						</h1>
						<div className="flex flex-wrap items-center justify-center gap-3 text-sm text-ink-2">
							{publishedAt && (
								<time
									dateTime={`${article.data?.data}`}
									className="flex items-center gap-1"
								>
									{publishedAt}
								</time>
							)}
							{publishedAt && readingTime > 0 && (
								<div className="w-1 h-1 bg-rule rounded-full" />
							)}
							{readingTime > 0 && <span>{readingTime} min de leitura</span>}
						</div>
						<div className="relative w-full aspect-video rounded-md overflow-hidden">
							<img
								src={cdn(article.data.cover?.url, 1920, 0)}
								alt={article.data.cover?.alt || ""}
								className="object-cover w-full h-full"
								fetchPriority="high"
							/>
						</div>
						<ShareButtons title={title} url={url} />
					</div>
				</div>

				<div className="prose prose-lg max-w-none prose-headings:font-bold prose-h1:text-4xl prose-h2:text-3xl prose-h3:text-2xl prose-h4:text-xl prose-p:leading-relaxed wrap-anywhere prose-a:text-brand-soft hover:prose-a:text-ink prose-a:no-underline prose-blockquote:border-l-4 prose-blockquote:border-brand prose-blockquote:pl-4 prose-blockquote:italic prose-ul:list-disc prose-ol:list-decimal prose-img:rounded-md prose-video:rounded-md prose-invert">
					{!!article.data.resume?.length && (
						<AiSummary field={article.data.resume} />
					)}
					<PostToc headings={headings} />
					<PrismicRichText
						field={article.data.editor}
						components={{
							heading1: ({ node, text }: any) => (
								<h2
									id={headingIds.get(node)}
									className="text-3xl font-bold mt-8 mb-4 text-ink border-b-2 border-brand pb-2 scroll-mt-28"
								>
									{text}
								</h2>
							),
							heading2: ({ node, text }: any) => (
								<h2
									id={headingIds.get(node)}
									className="text-3xl font-bold mt-6 mb-3 text-ink scroll-mt-28"
								>
									{text}
								</h2>
							),
							heading3: ({ node, text }: any) => (
								<h3
									id={headingIds.get(node)}
									className="text-2xl font-bold mt-5 mb-3 text-ink scroll-mt-28"
								>
									{text}
								</h3>
							),
							heading4: ({ text }: any) => (
								<h4 className="text-xl font-bold mt-4 mb-2 text-ink">{text}</h4>
							),
							paragraph: ({ node, children, text }: any) => {
								if (text?.startsWith("!vid")) {
									return (
										<video
											src={text.replace("!vid", "")}
											controls
											className="rounded-md w-full aspect-video my-6"
										/>
									);
								}
								if (text?.startsWith("!gif")) {
									return (
										<Dialog>
											<DialogTrigger asChild>
												<div className="my-6 rounded-md overflow-hidden cursor-pointer">
													<img
														src={text.replace("!gif", "")}
														alt="GIF"
														className="w-full h-auto transition-transform duration-500 hover:opacity-90"
														loading="lazy"
													/>
												</div>
											</DialogTrigger>
											<DialogContent className="border-0 bg-transparent p-0 shadow-none sm:max-w-full max-h-[90vh]">
												<div className="h-[calc(100vh-150px)] w-full overflow-clip rounded-md bg-transparent shadow-none">
													<img
														src={text.replace("!gif", "")}
														alt="GIF"
														className="h-full w-full object-contain"
													/>
												</div>
											</DialogContent>
										</Dialog>
									);
								}
								if (text?.startsWith("!aud")) {
									return (
										<audio
											controls
											autoPlay
											loop
											className="w-full rounded-lg my-4"
											controlsList="noplaybackrate nodownload"
										>
											<source src={text.replace("!aud", "")} />
										</audio>
									);
								}
								if (text?.startsWith("!warn")) {
									return (
										<div className="flex items-start gap-3 p-4 my-4 bg-yellow-900/30 border-l-4 border-yellow-500 rounded-r-lg">
											<RiAlertLine className="text-yellow-400 text-xl mt-0.5 shrink-0" />
											<p className="text-yellow-200">
												{text.replace("!warn ", "")}
											</p>
										</div>
									);
								}
								if (text?.startsWith("!spoiler")) {
									return (
										<span className="bg-rule text-rule hover:text-ink px-2 py-1 rounded-md transition-colors duration-150 ease-out motion-reduce:transition-none cursor-pointer">
											{text.replace("!spoiler ", "")}
										</span>
									);
								}
								const adSlot = adSlots.get(node);
								const hasAd = adSlot !== undefined && adsSorted[0]?.data?.link;
								return (
									<div className="my-4">
										<p className="leading-relaxed">{children}</p>
										{hasAd && (
											<div className="mt-4">
												<Ad ad={adsSorted} index={adSlot % adsSorted.length} />
											</div>
										)}
									</div>
								);
							},
							preformatted: ({ text }: any) => (
								<div className="relative bg-surface-2 border border-rule p-6 rounded-md my-6 overflow-hidden">
									<RiDoubleQuotesR className="absolute top-2 left-2 w-12 h-12 text-rule opacity-50" />
									<blockquote className="relative z-10 text-ink font-mono text-sm leading-relaxed">
										{text}
									</blockquote>
								</div>
							),
							embed: ({ node }: any) =>
								node.oembed.embed_url.includes("youtube.com") ||
								node.oembed.embed_url.includes("youtu.be") ? (
									<div className="my-6 rounded-md overflow-hidden">
										<iframe
											src={node.oembed.embed_url
												.replace("watch?v=", "embed/")
												.replace("youtu.be", "youtube.com/embed")}
											width="100%"
											height="100%"
											title={node.oembed.title as string}
											className="aspect-video"
											loading="lazy"
										/>
									</div>
								) : (
									<div
										dangerouslySetInnerHTML={{ __html: node.oembed.html }}
										className="w-full flex items-center justify-center my-6"
									/>
								),
							image: ({ node }: any) => (
								<Dialog>
									<DialogTrigger asChild>
										<div className="my-6 rounded-md overflow-hidden cursor-pointer">
											<img
												src={cdn(node.url, 1920, 0)}
												alt={node.alt as string}
												className="w-full h-auto transition-transform duration-500 hover:opacity-90"
												loading="lazy"
											/>
										</div>
									</DialogTrigger>
									<DialogContent className="border-0 bg-transparent p-0 shadow-none sm:max-w-full max-h-[90vh]">
										<div className="h-[calc(100vh-150px)] w-full overflow-clip rounded-md bg-transparent shadow-none">
											<img
												src={cdn(node.url, 1920, 0)}
												alt={node.alt as string}
												className="h-full w-full object-contain"
											/>
										</div>
									</DialogContent>
								</Dialog>
							),
							hyperlink: ({ node, children }: any) => (
								<a
									href={node.data.url as string}
									target={
										node.data.url?.includes("imperionetwork.fr")
											? undefined
											: "_blank"
									}
									rel={
										node.data.url?.includes("imperionetwork.fr")
											? undefined
											: "noopener noreferrer"
									}
									className={
										isFree
											? "inline-flex items-center gap-2 bg-brand-deep hover:bg-brand text-ink px-4 py-2 rounded-md font-medium transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] motion-reduce:transition-none"
											: "text-brand-soft hover:text-ink font-medium border-b-2 border-brand hover:border-ink transition-colors duration-200 motion-reduce:transition-none"
									}
								>
									{isFree && <RiExternalLinkLine />}
									{children}
								</a>
							),
							list: ({ children }: any) => (
								<ul className="list-disc ml-6 space-y-2 my-4 text-ink-2">
									{children}
								</ul>
							),
							oList: ({ children }: any) => (
								<ol className="list-decimal ml-6 space-y-2 my-4 text-ink-2">
									{children}
								</ol>
							),
						}}
					/>

					{isFree && article.data.titulo?.includes("Epic Games") && (
						<div className="bg-surface-2 border border-rule rounded-md p-8 my-8">
							<h2 className="text-3xl font-bold text-center mb-6 text-ink">
								Perguntas Frequentes
							</h2>
							<div className="space-y-6">
								<div>
									<h3 className="text-xl font-semibold mb-2 text-ink">
										Página com Missing account id
									</h3>
									<p className="text-ink-2">
										Logue na Epic Games primeiro no{" "}
										<b>seu navegador habitual</b>. Não use navegadores
										diferentes no processo.
									</p>
								</div>
								<div>
									<h3 className="text-xl font-semibold mb-2 text-ink">
										O checkout deu erro "Não foi possível completar esta compra"
									</h3>
									<p className="text-ink-2">
										Você já tem <b>um ou mais jogos</b> do carrinho na sua
										biblioteca. Se faltar algum, use a própria página da Epic
										Games para adicionar.
									</p>
								</div>
								<div>
									<h3 className="text-xl font-semibold mb-2 text-ink">
										Preciso instalar a loja?
									</h3>
									<p className="text-ink-2">
										Não, <b>você nunca será obrigado</b> a instalar a Epic Games
										para resgatar qualquer jogo.
									</p>
								</div>
								<div>
									<h3 className="text-xl font-semibold mb-2 text-ink">
										Existe algum padrão na Epic Games?
									</h3>
									<p className="text-ink-2">
										Sim, a Epic Games possui um padrão de oferecer jogos
										gratuitos nas quintas-feiras às{" "}
										<b>15h ou 16h (Lisboa) | 11h ou 12h (Brasilília)</b>.
									</p>
								</div>
							</div>
						</div>
					)}

					{reviewWithSteamPage?.steam_page?.url && (
						<div className="my-8 rounded-md overflow-hidden">
							<iframe
								src={reviewWithSteamPage.steam_page.url as string}
								title="Steam page"
								height="190"
								className="w-full aspect-video"
							/>
						</div>
					)}
				</div>

				<div className="w-full space-y-8 mt-2">
					{article.data.review?.[0]?.estado && (
						<>
							<hr className="border-t border-rule" />
							<div className="bg-surface-2 border border-rule rounded-md p-6">
								<div className="flex max-md:flex-col gap-6 items-center">
									<img
										src={cdn(article.data.cover?.url, 400, 0)}
										className="rounded-md aspect-video w-full md:w-48 object-cover"
										alt={article.data.cover?.alt || ""}
										loading="lazy"
									/>
									<div className="flex-1 flex flex-col max-md:items-center max-md:text-center">
										<h2 className="text-2xl font-bold text-ink mb-2 wrap-anywhere">
											{title.replace("Review - ", "")}
										</h2>
										<PrismicRichText
											field={article.data.review[0]?.descricao}
											components={{
												paragraph: ({ text }: any) => (
													<p className="text-ink-2 leading-relaxed">{text}</p>
												),
											}}
										/>
										<p className="text-sm mt-3 text-ink-2">
											Descobre como funciona o nosso sistema de notas, lendo a
											nossa{" "}
											<a
												href="/review-policy"
												className="text-brand-soft hover:text-ink font-medium"
											>
												política de análises
											</a>
											.
										</p>
									</div>
									{rating && RATING_ICONS[rating] && (
										<div className="flex items-center justify-center p-4">
											<RatingSeal
												rating={rating as "Feliz" | "Mediano" | "Desiludido"}
												className="w-28 h-28 drop-shadow-[0_6px_10px_rgba(0,0,0,0.6)] -rotate-6"
											/>
										</div>
									)}
								</div>
							</div>
						</>
					)}
					<AuthorBox uid={author.uid} data={author.data} />
					<RelatedPosts posts={related} />
					<script src="https://platform.twitter.com/widgets.js" async />
				</div>
			</article>
		</>
	);
}
