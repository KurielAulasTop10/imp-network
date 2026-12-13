export default function CategoryList({ categories }: { categories: string[] }) {
	return (
		<div className="flex flex-wrap justify-center gap-2 max-w-full">
			{categories.map((category) => (
				<a
					href={`/categoria/${category}`}
					key={category}
					className="max-w-full text-red-600 bg-red-600/30 transition-colors duration-150 ease-out motion-reduce:transition-none hover:bg-red-600 hover:text-white rounded-md px-2 py-1 text-sm capitalize font-normal wrap-anywhere"
				>
					{category}
				</a>
			))}
		</div>
	);
}
