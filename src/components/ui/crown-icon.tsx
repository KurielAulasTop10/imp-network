interface CrownIconProps {
	className?: string;
}

export default function CrownIcon({ className }: CrownIconProps) {
	return (
		<svg
			aria-hidden="true"
			viewBox="0 0 24 24"
			fill="currentColor"
			className={className}
		>
			<path d="M2.5 18.5 1.5 7l5.5 4.5L12 4l5 7.5L22.5 7l-1 11.5ZM3.5 20.5h17v2h-17Z" />
		</svg>
	);
}
