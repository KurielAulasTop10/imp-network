import { PrismicRichText } from "@prismicio/react";
import type { AuthorDocument } from "@/prismicio-types";
import { cdn } from "@/utils/cdn";

interface AuthorBoxProps {
	uid: string;
	data: AuthorDocument["data"];
}

const CROWN_OUTER =
	"[clip-path:polygon(0_0,22%_36px,50%_0,78%_36px,100%_0,100%_100%,0_100%)]";
const CROWN_INNER =
	"[clip-path:polygon(2px_5px,22%_40px,50%_5px,78%_40px,calc(100%-2px)_5px,calc(100%-2px)_calc(100%-2px),2px_calc(100%-2px))]";

export default function AuthorBox({ uid, data }: AuthorBoxProps) {
	return (
		<div className={`bg-brand ${CROWN_OUTER}`}>
			<div className={`bg-surface-2 pt-16 pb-7 px-6 sm:px-10 ${CROWN_INNER}`}>
				<div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start text-center sm:text-left">
					<img
						src={cdn(data.avatar.url as string, 80, 80)}
						className="rounded-full w-20 h-20 shrink-0 object-cover ring-2 ring-brand ring-offset-4 ring-offset-surface-2"
						alt={data.avatar.alt || ""}
						loading="lazy"
					/>
					<div className="flex-1 min-w-0">
						<p className="text-ink-2 text-sm">Redigido por</p>
						<span className="text-ink text-2xl font-bold capitalize block mb-2 wrap-break-word">
							{uid.replaceAll("-", " ")}
						</span>
						<div className="text-ink-2 leading-relaxed">
							<PrismicRichText
								field={data.descricao}
								components={{
									paragraph: ({ children }) => (
										<p className="mb-2 last:mb-0">{children}</p>
									),
								}}
							/>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
