import { useId } from "react";

type Rating = "Feliz" | "Mediano" | "Desiludido";

const MOUTHS: Record<Rating, string> = {
	Feliz: "M-12 4 Q0 18 12 4",
	Mediano: "M-10 9 H10",
	Desiludido: "M-12 14 Q0 2 12 14",
};

const LABELS: Record<Rating, string> = {
	Feliz: "Nota: feliz",
	Mediano: "Nota: mediano",
	Desiludido: "Nota: desiludido",
};

const WAX = "#dd3333";
const WAX_LIGHT = "#f26a6a";
const WAX_DARK = "#7a0f0f";
const WAX_DEEP = "#4a0707";

const LOBES = 7;
const edgePath = (() => {
	const steps = 140;
	const pts = Array.from({ length: steps }, (_, i) => {
		const a = (i / steps) * Math.PI * 2 - Math.PI / 2;
		const r = 45 + 3.2 * Math.cos(LOBES * (a + Math.PI / 2));
		return `${(50 + r * Math.cos(a)).toFixed(2)} ${(50 + r * Math.sin(a)).toFixed(2)}`;
	});
	return `M${pts.join("L")}Z`;
})();

const spikes = Array.from({ length: 6 }, (_, i) => {
	const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
	return {
		x: 50 + 34 * Math.cos(a),
		y: 50 + 34 * Math.sin(a),
		deg: (a * 180) / Math.PI + 90,
	};
});

function Face({ rating, stroke }: { rating: Rating; stroke: string }) {
	return (
		<g
			fill="none"
			stroke={stroke}
			strokeWidth={2.6}
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<circle r={25} />
			<path d="M-9 -9 V-4" />
			<path d="M9 -9 V-4" />
			<path d={MOUTHS[rating]} />
		</g>
	);
}

export default function RatingSeal({
	rating,
	className,
}: {
	rating: Rating;
	className?: string;
}) {
	const id = useId();
	return (
		<svg
			viewBox="0 0 100 100"
			role="img"
			aria-label={LABELS[rating]}
			className={className}
		>
			<defs>
				<radialGradient id={`${id}-wax`} cx="35%" cy="30%" r="85%">
					<stop offset="0" stopColor={WAX_LIGHT} />
					<stop offset="0.45" stopColor={WAX} />
					<stop offset="1" stopColor={WAX_DARK} />
				</radialGradient>
			</defs>
			<path d={edgePath} fill={`url(#${id}-wax)`} />
			<path d={edgePath} fill="none" stroke={WAX_DEEP} strokeWidth={1} />
			<circle
				cx={50}
				cy={50}
				r={38}
				fill="none"
				stroke={WAX_DEEP}
				strokeWidth={2}
			/>
			<circle
				cx={50}
				cy={50}
				r={38}
				fill="none"
				stroke={WAX_LIGHT}
				strokeWidth={1}
				transform="translate(0.9 0.9)"
				opacity={0.7}
			/>
			<circle
				cx={50}
				cy={50}
				r={31}
				fill="none"
				stroke={WAX_DEEP}
				strokeWidth={1.2}
			/>
			{spikes.map((s) => (
				<path
					key={s.deg}
					d="M0 -4.5 L3 0 L0 4.5 L-3 0Z"
					fill={WAX_DARK}
					stroke={WAX_DEEP}
					strokeWidth={0.8}
					transform={`translate(${s.x.toFixed(2)} ${s.y.toFixed(2)}) rotate(${s.deg.toFixed(1)})`}
				/>
			))}
			<g transform="translate(50 50)">
				<g transform="translate(1 1.2)" opacity={0.75}>
					<Face rating={rating} stroke={WAX_LIGHT} />
				</g>
				<Face rating={rating} stroke={WAX_DEEP} />
			</g>
		</svg>
	);
}
