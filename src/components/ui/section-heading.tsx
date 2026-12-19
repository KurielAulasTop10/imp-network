import type { ReactNode } from "react";
import CrownIcon from "@/components/ui/crown-icon";

interface SectionHeadingProps {
	children: ReactNode;
	id?: string;
	className?: string;
	as?: "h2" | "h3";
}

export default function SectionHeading({
	children,
	id,
	className = "",
	as: Tag = "h2",
}: SectionHeadingProps) {
	return (
		<div className={`flex items-center gap-3 ${className}`}>
			<CrownIcon className="size-5 shrink-0 text-brand" />
			<Tag id={id} className="font-semibold text-ink text-lg">
				{children}
			</Tag>
			<span aria-hidden="true" className="h-px flex-1 bg-rule" />
			<span
				aria-hidden="true"
				className="size-1.5 shrink-0 rotate-45 bg-brand"
			/>
		</div>
	);
}
