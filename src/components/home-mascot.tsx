import { memo } from "react";
import { useTranslation } from "react-i18next";
import {
	type MuzaAccessory,
	MuzaMascot,
} from "@/components/muza-mascot/muza-mascot";
import { cn } from "@/utils/twMerge";

interface HomeMascotProps {
	className?: string;
	accessory?: MuzaAccessory;
}

export const HomeMascot = memo(({ className, accessory }: HomeMascotProps) => {
	const { t } = useTranslation();

	return (
		<span
			className={cn(
				"pointer-events-auto relative inline-block size-36 sm:size-48",
				className,
			)}
		>
			<MuzaMascot
				interactive
				accessory={accessory}
				label={t("home.mascotInteract")}
				className="block size-full"
			/>
			{accessory === "witch-hat" && (
				<svg
					aria-hidden="true"
					focusable="false"
					className="muza-pumpkin pointer-events-none absolute -right-2 bottom-1 size-10 sm:size-12"
					viewBox="0 0 64 56"
				>
					<ellipse
						cx="32"
						cy="51"
						rx="23"
						ry="4"
						className="fill-zinc-950/20"
					/>
					<path
						d="M31 17C30 11 33 6 39 4L42 9C37 10 35 13 36 18Z"
						className="fill-lime-600 stroke-lime-800"
						strokeLinejoin="round"
						strokeWidth="2"
					/>
					<path
						d="M32 16C24 11 17 15 14 18C3 17 1 31 6 41C11 49 19 51 25 49C29 52 36 52 40 49C48 51 57 46 60 39C65 27 58 17 50 18C46 14 39 13 32 16Z"
						className="fill-orange-400 stroke-orange-800"
						strokeWidth="2"
					/>
					<path
						d="M19 19C10 28 14 42 20 46M45 19C54 27 51 42 45 46"
						className="fill-none stroke-orange-600"
						strokeLinecap="round"
						strokeWidth="2"
					/>
					<g className="fill-orange-950">
						<circle cx="24" cy="31" r="3" />
						<circle cx="40" cy="31" r="3" />
						<path d="M24 38Q32 43 40 38C38 47 26 47 24 38Z" />
					</g>
					<path d="M27 39Q32 41 37 39L35 42H29Z" className="fill-amber-100" />
				</svg>
			)}
		</span>
	);
});

HomeMascot.displayName = "HomeMascot";
