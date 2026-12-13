export interface Category {
	slug: string;
	tag: string;
	label: string;
	description: string;
}

export const CATEGORIES: Category[] = [
	{
		slug: "notícia",
		tag: "Notícia",
		label: "Notícias",
		description: "Tudo o que acontece no mundo dos games, em tempo real.",
	},
	{
		slug: "grátis",
		tag: "Grátis",
		label: "Jogos grátis",
		description:
			"Jogos gratuitos e promoções para resgatar antes que acabem, com data de expiração.",
	},
	{
		slug: "review",
		tag: "Review",
		label: "Reviews",
		description:
			"Análises honestas dos jogos, com nota baseada na nossa política de reviews.",
	},
	{
		slug: "guia",
		tag: "Guia",
		label: "Guias",
		description: "Passo a passo, dicas e tutoriais para você zerar sem travar.",
	},
	{
		slug: "playstation",
		tag: "PlayStation",
		label: "PlayStation",
		description: "Notícias, lançamentos e ofertas do universo PlayStation.",
	},
	{
		slug: "xbox",
		tag: "Xbox",
		label: "Xbox",
		description: "Notícias, Game Pass e lançamentos do universo Xbox.",
	},
	{
		slug: "nintendo",
		tag: "Nintendo",
		label: "Nintendo",
		description: "Tudo sobre Switch e os jogos da Nintendo.",
	},
	{
		slug: "pc",
		tag: "PC",
		label: "PC",
		description: "Steam, Epic, GOG e tudo para quem joga no computador.",
	},
	{
		slug: "mobile",
		tag: "Mobile",
		label: "Mobile",
		description: "Jogos e novidades para Android e iOS.",
	},
	{
		slug: "anime",
		tag: "Anime",
		label: "Animes",
		description: "Lançamentos, temporadas e notícias do mundo dos animes.",
	},
	{
		slug: "cinema",
		tag: "Cinema",
		label: "Cinema",
		description: "Filmes e séries que conversam com o universo gamer.",
	},
	{
		slug: "tech",
		tag: "Tech",
		label: "Tech",
		description: "Hardware, periféricos e tecnologia para quem joga.",
	},
];
