import { useState } from "react";
import {
	RiCheckLine,
	RiFacebookCircleLine,
	RiLinksLine,
	RiTwitterXLine,
	RiWhatsappLine,
} from "react-icons/ri";

interface ShareButtonsProps {
	title: string;
	url: string;
}

const itemClass =
	"flex size-11 cursor-pointer items-center justify-center border border-rule text-ink-2 transition-colors duration-200 ease-out hover:border-brand hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-soft motion-reduce:transition-none";

export default function ShareButtons({ title, url }: ShareButtonsProps) {
	const [copied, setCopied] = useState(false);
	const encodedUrl = encodeURIComponent(url);
	const encodedTitle = encodeURIComponent(title);

	const links = [
		{
			label: "Compartilhar no WhatsApp",
			href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
			Icon: RiWhatsappLine,
		},
		{
			label: "Compartilhar no X",
			href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
			Icon: RiTwitterXLine,
		},
		{
			label: "Compartilhar no Facebook",
			href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
			Icon: RiFacebookCircleLine,
		},
	];

	const copy = async () => {
		if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
			await navigator.share({ title, url }).catch(() => null);
			return;
		}
		await navigator.clipboard.writeText(url).catch(() => null);
		setCopied(true);
		setTimeout(() => setCopied(false), 2000);
	};

	return (
		<div className="flex flex-wrap items-center justify-center gap-2">
			<span className="mr-1 text-ink-2 text-sm">Compartilhar</span>
			{links.map(({ label, href, Icon }) => (
				<a
					key={label}
					href={href}
					target="_blank"
					rel="noopener noreferrer"
					aria-label={label}
					className={itemClass}
				>
					<Icon aria-hidden="true" className="size-5" />
				</a>
			))}
			<button
				type="button"
				onClick={copy}
				aria-label={copied ? "Link copiado" : "Copiar link"}
				className={itemClass}
			>
				{copied ? (
					<RiCheckLine aria-hidden="true" className="size-5 text-brand-soft" />
				) : (
					<RiLinksLine aria-hidden="true" className="size-5" />
				)}
			</button>
			<span role="status" className="sr-only">
				{copied ? "Link copiado" : ""}
			</span>
		</div>
	);
}
