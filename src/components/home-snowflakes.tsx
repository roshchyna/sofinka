import { Snowflake } from "lucide-react";
import { cn } from "@/utils/twMerge";

const snowflakes = [
	"top-1/6 left-1 size-5 sm:left-1/12 sm:size-7",
	"top-1/4 right-2 size-4 sm:right-1/12",
	"top-2/5 left-1 size-3 xl:left-1/24 xl:size-6",
	"top-1/2 right-1 size-5 xl:right-1/24 xl:size-8",
	"top-2/3 right-1/12 hidden size-4 xl:block",
	"bottom-1/5 left-2 size-4 xl:left-1/12 xl:size-7",
	"right-2 bottom-1/12 size-3 sm:right-1/12 sm:size-6",
];

export function HomeSnowflakes() {
	return (
		<div
			aria-hidden="true"
			className="pointer-events-none fixed inset-0 -z-1 text-sky-800/25 dark:text-sky-100/30"
		>
			{snowflakes.map((position) => (
				<Snowflake
					key={position}
					className={cn("absolute", position)}
					strokeWidth={1.5}
				/>
			))}
		</div>
	);
}
