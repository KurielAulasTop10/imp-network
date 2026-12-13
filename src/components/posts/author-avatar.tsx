import { useState } from "react";
import { getInitials } from "@/utils/author-name";
import { cdn } from "@/utils/cdn";

interface AuthorAvatarProps {
	url?: string | null;
	alt?: string | null;
	name: string;
	size: number;
	className?: string;
}

export default function AuthorAvatar({
	url,
	alt,
	name,
	size,
	className = "",
}: AuthorAvatarProps) {
	const [failed, setFailed] = useState(false);

	if (!url || failed) {
		return (
			<span
				role="img"
				aria-label={name}
				className={`flex shrink-0 select-none items-center justify-center rounded-full bg-brand-deep font-bold text-ink uppercase ${className}`}
			>
				{getInitials(name) || "?"}
			</span>
		);
	}

	return (
		<img
			src={cdn(url, size, size)}
			alt={alt || ""}
			className={`shrink-0 rounded-full object-cover ${className}`}
			loading="lazy"
			onError={() => setFailed(true)}
		/>
	);
}
