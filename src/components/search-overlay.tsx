import * as Dialog from "@radix-ui/react-dialog";
import { useRef } from "react";
import { RiCloseLine, RiSearchLine } from "react-icons/ri";

const SUGGESTIONS = [
	{ label: "Jogos grátis", href: "/categoria/grátis" },
	{ label: "Reviews", href: "/categoria/review" },
	{ label: "Guias", href: "/categoria/guia" },
	{ label: "PlayStation", href: "/categoria/playstation" },
	{ label: "Xbox", href: "/categoria/xbox" },
];

export default function SearchOverlay() {
	const inputRef = useRef<HTMLInputElement>(null);

	return (
		<Dialog.Root>
			<Dialog.Trigger asChild>
				<button
					type="button"
					aria-label="Pesquisar"
					className="ml-auto flex size-11 cursor-pointer items-center justify-center border border-rule text-ink-2 transition-colors duration-200 ease-out hover:border-brand hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-soft motion-reduce:transition-none lg:hidden"
				>
					<RiSearchLine aria-hidden="true" className="size-5" />
				</button>
			</Dialog.Trigger>
			<Dialog.Portal>
				<Dialog.Overlay className="fixed inset-0 z-50 bg-scrim data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=open]:fade-in motion-reduce:animate-none" />
				<Dialog.Content
					aria-describedby={undefined}
					onOpenAutoFocus={(e) => {
						e.preventDefault();
						inputRef.current?.focus();
					}}
					className="fixed inset-x-0 top-0 z-50 border-rule border-b bg-surface p-4 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top motion-reduce:animate-none"
				>
					<Dialog.Title className="sr-only">Pesquisar no site</Dialog.Title>
					<form
						action="/search"
						method="get"
						role="search"
						className="flex items-center gap-2"
					>
						<div className="flex flex-1 items-center gap-2 border border-rule bg-surface-2 px-3 focus-within:border-brand">
							<RiSearchLine aria-hidden="true" className="size-5 text-ink-2" />
							<input
								ref={inputRef}
								type="search"
								name="q"
								enterKeyHint="search"
								autoComplete="off"
								placeholder="Pesquisar matérias"
								aria-label="Pesquisar no site"
								className="h-12 w-full bg-transparent text-base text-ink placeholder:text-ink-2 focus:outline-none"
							/>
						</div>
						<Dialog.Close asChild>
							<button
								type="button"
								aria-label="Fechar pesquisa"
								className="flex size-12 shrink-0 cursor-pointer items-center justify-center text-ink-2 transition-colors duration-200 ease-out hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-soft motion-reduce:transition-none"
							>
								<RiCloseLine aria-hidden="true" className="size-6" />
							</button>
						</Dialog.Close>
					</form>
					<ul className="mt-4 flex flex-wrap gap-2">
						{SUGGESTIONS.map(({ label, href }) => (
							<li key={href}>
								<a
									href={href}
									className="flex min-h-11 items-center border border-rule px-3 text-ink-2 text-sm transition-colors duration-200 ease-out hover:border-brand hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-soft motion-reduce:transition-none"
								>
									{label}
								</a>
							</li>
						))}
					</ul>
				</Dialog.Content>
			</Dialog.Portal>
		</Dialog.Root>
	);
}
