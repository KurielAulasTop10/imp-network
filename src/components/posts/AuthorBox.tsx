import { PrismicRichText } from "@prismicio/react";
import AuthorAvatar from "@/components/posts/author-avatar";
import type { AuthorDocument } from "@/prismicio-types";
import { getAuthorName } from "@/utils/author-name";

interface AuthorBoxProps {
	uid: string;
	data: AuthorDocument["data"];
}

const CROWN_OUTER =
	"[clip-path:polygon(0_0,22%_36px,50%_0,78%_36px,100%_0,100%_100%,0_100%)]";
const CROWN_INNER =
	"[clip-path:polygon(2px_5px,22%_40px,50%_5px,78%_40px,calc(100%-2px)_5px,calc(100%-2px)_calc(100%-2px),2px_calc(100%-2px))]";

export default function AuthorBox({ uid, data }: AuthorBoxProps) {
	const authorName = getAuthorName(uid);

	return (
		<div className={`bg-brand ${CROWN_OUTER}`}>
			<div className={`bg-surface-2 pt-16 pb-7 px-6 sm:px-10 ${CROWN_INNER}`}>
				<div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start text-center sm:text-left">
					<AuthorAvatar
						url={data.avatar?.url}
						alt={data.avatar?.alt}
						name={authorName}
						size={160}
						className="size-20 text-2xl ring-2 ring-brand ring-offset-4 ring-offset-surface-2"
					/>
					<div className="flex-1 min-w-0">
						<p className="text-ink-2 text-sm">Redigido por</p>
						<span className="text-ink text-2xl font-bold capitalize block mb-2 wrap-anywhere">
							{authorName}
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
