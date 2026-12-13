import type { AuthorDocument, PostDocument } from "@/prismicio-types";

export type BreakState = "demo" | "worst" | "empty" | "one" | "many";

export const BREAK_STATES: { id: BreakState; label: string }[] = [
	{ id: "demo", label: "Demo data" },
	{ id: "worst", label: "Worst case" },
	{ id: "empty", label: "Empty" },
	{ id: "one", label: "One" },
	{ id: "many", label: "1,000 rows" },
];

const img = (name: string) => `https://example.com/images/${name}.jpg`;

const author = (
	uid: string,
	avatar: string | null,
	descricao: string,
): AuthorDocument =>
	({
		uid,
		data: {
			avatar: { url: avatar, alt: null },
			banner: { url: null },
			descricao: descricao
				? [{ type: "paragraph", text: descricao, spans: [] }]
				: [],
		},
	}) as unknown as AuthorDocument;

const post = (
	uid: string,
	titulo: string,
	authorUid: string,
	tags: string[],
	data: string,
	coverAlt: string | null = null,
): PostDocument =>
	({
		uid,
		tags,
		data: {
			titulo,
			data,
			cover: { url: img(uid), alt: coverAlt },
			author: { uid: authorUid },
			editor: [],
			review: [],
			resume: [],
		},
	}) as unknown as PostDocument;

export const DEMO_AUTHORS = [
	author("bruno", img("bruno-avatar"), "Editor da Império Network."),
];

export const DEMO_POSTS = [
	post(
		"demo-1",
		"Novo trailer de God of War",
		"bruno",
		["notícia", "playstation"],
		"2026-06-01T12:00:00+0000",
	),
	post(
		"demo-2",
		"Review - Hades II",
		"bruno",
		["review", "pc"],
		"2026-06-02T12:00:00+0000",
	),
	post(
		"demo-3",
		"Jogos grátis da semana",
		"bruno",
		["grátis"],
		"2026-06-03T12:00:00+0000",
	),
];

export const WORST_AUTHORS = [
	author(
		"aleksandra-wisniewska-kowalczyk",
		img("aleksandra-avatar"),
		"Jornalista de games e tecnologia há mais de quinze anos, cobriu a Gamescom, a E3, a Summer Game Fest e a Tokyo Game Show, e escreve sobre jogos independentes, hardware, anime e cinema, entre outros assuntos que o editor decidir pedir.",
	),
	author("jo", img("jo-avatar"), ""),
	author("x", img("x-avatar"), "A"),
	author(
		"maria-jose-de-la-cruz-y-fernandez",
		"https://example.com/404-avatar.jpg",
		"Texto\n\nCom\nquebras",
	),
	author("seán-o-brien-ó-súilleabháin", img("sean-avatar"), "Redator."),
];

const WORST_TAGS = [
	"notícia",
	"playstation",
	"xbox",
	"nintendo",
	"pc",
	"mobile",
	"anime",
	"cinema",
	"guia",
	"tech",
	"review",
	"customer-feedback-from-enterprise-onboarding",
];

export const WORST_POSTS = [
	post(
		"worst-1",
		"Kingdom Hearts IV, Final Fantasy VII Remake Parte 3 e o Novo Jogo da Série Dragon Quest Chegam Juntos ao Nintendo Switch 2, PlayStation 5, Xbox Series X|S e PC em 2027, Confirma Square Enix",
		"aleksandra-wisniewska-kowalczyk",
		WORST_TAGS,
		"2026-06-14T23:30:00-08:00",
	),
	post("worst-2", "Oi", "jo", [], "1970-01-01T00:00:00+0000"),
	post(
		"worst-3",
		"Review - 王秀英の冒険: ドラゴンクエスト",
		"x",
		["review"],
		"2026-12-31T23:30:00-08:00",
	),
	post(
		"worst-4",
		"Atualização de Benachrichtigungseinstellungsverwaltungsdatenbankserver",
		"maria-jose-de-la-cruz-y-fernandez",
		["tech"],
		"2099-01-01T00:00:00+0000",
	),
	post(
		"worst-5",
		"<script>alert(1)</script> &amp; **bold** Grátis na Epic Games",
		"seán-o-brien-ó-súilleabháin",
		["grátis"],
		"2026-06-12T12:00:00+0000",
	),
	post(
		"worst-6",
		"https://example.com/workspaces/acme/projects/q3-launch/docs/9f8e7d6c5b4a?tab=comments&filter=unresolved",
		"jo",
		["notícia"],
		"2026-06-10T12:00:00+0000",
	),
	post(
		"worst-7",
		"🦊 Fox — Đặng Thị Ngọc Hân Ôn Tập Ắẳẵ",
		"x",
		["anime"],
		"invalid-date",
	),
	post("worst-8", "   ", "jo", ["cinema"], "2026-06-09T12:00:00+0000"),
];

export const WORST_ARTICLE = {
	uid: "worst-article",
	tags: WORST_TAGS,
	data: {
		titulo: WORST_POSTS[0].data.titulo,
		data: "2026-12-31T23:30:00-08:00",
		cover: { url: img("worst-cover"), alt: null },
		resume: [
			{
				type: "paragraph",
				text: "Resumo gerado por IA com uma frase longa o bastante para quebrar em várias linhas dentro do cartão, incluindo https://example.com/workspaces/acme/projects/q3-launch/docs/9f8e7d6c5b4a?tab=comments&filter=unresolved sem espaços.",
				spans: [],
			},
		],
		editor: [
			{
				type: "heading2",
				text: "Benachrichtigungseinstellungsverwaltungsdatenbankserver",
				spans: [],
			},
			{
				type: "paragraph",
				text: "https://example.com/workspaces/acme/projects/q3-launch/docs/9f8e7d6c5b4a?tab=comments&filter=unresolved",
				spans: [],
			},
			{
				type: "paragraph",
				text: `${"Parágrafo longo de notícia com palavras comuns. ".repeat(40)}`,
				spans: [],
			},
			{
				type: "paragraph",
				text: "!warn Aviso muito longo ".repeat(10),
				spans: [],
			},
			{
				type: "paragraph",
				text: "!spoiler Spoiler que revela o final do jogo inteiro",
				spans: [],
			},
			{
				type: "preformatted",
				text: "IMG_20250914_183022_HDR_portrait_edited_edited_IMG_20250914_183022_HDR_portrait_edited_edited.HEIC",
				spans: [],
			},
			{
				type: "image",
				url: img("body-image"),
				alt: null,
				dimensions: { width: 200, height: 4000 },
			},
			{
				type: "list-item",
				text: "Item de lista com texto longo ".repeat(8),
				spans: [],
			},
		],
		review: [
			{
				estado: true,
				rating: "Desiludido",
				steam_page: { url: null },
				descricao: [
					{ type: "paragraph", text: "Análise longa. ".repeat(60), spans: [] },
				],
			},
		],
	},
};

export const DEMO_ARTICLE = {
	uid: "demo-article",
	tags: ["notícia", "playstation"],
	data: {
		titulo: "Novo trailer de God of War",
		data: "2026-06-01T12:00:00+0000",
		cover: { url: img("demo-cover"), alt: "Capa" },
		resume: [],
		editor: [{ type: "paragraph", text: "Texto curto de exemplo.", spans: [] }],
		review: [],
	},
};

export function manyPosts(count = 1000): PostDocument[] {
	return Array.from({ length: count }, (_, i) => {
		const base = WORST_POSTS[i % WORST_POSTS.length];
		return { ...base, uid: `many-${i}` } as PostDocument;
	});
}
