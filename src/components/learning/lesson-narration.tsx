import { Square, Volume2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { MuzaMascot } from "@/components/muza-mascot/muza-mascot";
import type { Language } from "@/i18n/languages";
import { Button } from "@/ui/button";
import { cn } from "@/utils/twMerge";

const exerciseNarrationPrefixes = {
	"tens-and-ones/split-34": "split_34",
	"tens-and-ones/tens-52": "tens_52",
	"tens-and-ones/match-parts": "match_parts",
	"tens-and-ones/explain-67": "explain_67",
	"tens-and-ones/ones-83": "ones_83",
	"tens-and-ones/pencils-38": "pencils_38",
} as const;

type ExercisePrefix =
	(typeof exerciseNarrationPrefixes)[keyof typeof exerciseNarrationPrefixes];

export function getExerciseNarrationPrefix(
	id: string,
): ExercisePrefix | undefined {
	return Object.hasOwn(exerciseNarrationPrefixes, id)
		? exerciseNarrationPrefixes[id as keyof typeof exerciseNarrationPrefixes]
		: undefined;
}

type ClipId =
	| "lesson_goal"
	| "example_34_explanation"
	| "lesson_final"
	| "correct_feedback"
	| "incorrect_feedback"
	| `${ExercisePrefix}_${"question" | "hint" | "explanation"}`;

export type NarrationClip = {
	id: ClipId;
	label: "listen" | "question" | "hint" | "feedback" | "explanation";
};

type Playback = {
	id: ClipId;
	status: "loading" | "playing" | "error";
};

export function LessonNarration({
	language,
	clips,
	featured = false,
}: {
	language: Language;
	clips: readonly NarrationClip[];
	featured?: boolean;
}) {
	const { t } = useTranslation(undefined, { lng: language });
	const audioRef = useRef<HTMLAudioElement | null>(null);
	const [playback, setPlayback] = useState<Playback>();

	const releaseAudio = useCallback(() => {
		const audio = audioRef.current;
		audioRef.current = null;
		if (!audio) return;
		audio.pause();
		audio.removeAttribute("src");
		audio.load();
	}, []);

	useEffect(() => releaseAudio, [releaseAudio]);

	function toggleClip(id: ClipId) {
		const wasActive = playback?.id === id && playback.status !== "error";
		releaseAudio();
		if (wasActive) {
			setPlayback(undefined);
			return;
		}

		const audio = new Audio();
		audioRef.current = audio;
		const update = (status: Playback["status"]) => {
			if (audioRef.current === audio) setPlayback({ id, status });
		};
		const finish = () => {
			if (audioRef.current !== audio) return;
			releaseAudio();
			setPlayback(undefined);
		};
		const fail = () => {
			if (audioRef.current !== audio) return;
			releaseAudio();
			setPlayback({ id, status: "error" });
		};
		audio.onplaying = () => update("playing");
		audio.onwaiting = () => update("loading");
		audio.onpause = finish;
		audio.onended = finish;
		audio.onerror = fail;
		audio.src = `/audio/tens_and_ones/${language}/${id}.mp3`;
		setPlayback({ id, status: "loading" });
		void audio.play().catch(fail);
	}

	return (
		<aside
			className={cn("flex min-w-0 items-center gap-2", featured && "gap-4")}
		>
			<MuzaMascot
				state={playback?.status === "playing" ? "speaking" : "idle"}
				label={t("home.mascotAria")}
				className={cn("shrink-0", featured ? "size-24 sm:size-36" : "size-9")}
			/>
			<div className="grid min-w-0 gap-2">
				<div className="flex flex-wrap gap-2">
					{clips.map(({ id, label }) => {
						const active = playback?.id === id && playback.status !== "error";
						return (
							<Button
								key={id}
								variant="outline"
								className="h-auto min-h-11 justify-start px-3 py-2 text-left whitespace-normal"
								onClick={() => toggleClip(id)}
							>
								{active ? (
									<Square aria-hidden="true" />
								) : (
									<Volume2 aria-hidden="true" />
								)}
								{active
									? t("lessonNarration.stop")
									: t(`lessonNarration.${label}`)}
							</Button>
						);
					})}
				</div>
				{playback?.status === "error" && (
					<output className="text-sm text-zinc-600 dark:text-zinc-300">
						{t("lessonNarration.error")}
					</output>
				)}
			</div>
		</aside>
	);
}
