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

export function getExerciseNarrationPrefix(id: string) {
	return Object.hasOwn(exerciseNarrationPrefixes, id)
		? exerciseNarrationPrefixes[id as keyof typeof exerciseNarrationPrefixes]
		: id.replaceAll(/[-/]/g, "_");
}

export type NarrationClip = {
	id: string;
	label: "listen" | "question" | "hint" | "feedback" | "explanation";
};

type Playback = {
	id: string;
	status: "loading" | "playing" | "error";
};

export function LessonNarration({
	language,
	lessonId,
	clips,
	featured = false,
}: {
	language: Language;
	lessonId: string;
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

	function toggleClip(id: string) {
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
		audio.src = `/audio/grade-3/${lessonId}/${language}/${id}.mp3`;
		setPlayback({ id, status: "loading" });
		void audio.play().catch(fail);
	}

	function renderControls(group: readonly NarrationClip[], showMascot = true) {
		if (!showMascot && group.length === 0) {
			return null;
		}

		return (
			<aside
				className={cn("flex min-w-0 items-center gap-2", featured && "gap-4")}
			>
				{showMascot && (
					<MuzaMascot
						state={playback?.status === "playing" ? "speaking" : "idle"}
						label={t("home.mascotAria")}
						className={cn(
							"shrink-0",
							featured ? "size-24 sm:size-36" : "size-9",
						)}
					/>
				)}
				<div className="grid min-w-0 gap-2">
					<div className="flex flex-wrap gap-2">
						{group.map(({ id, label }) => {
							const active = playback?.id === id && playback.status !== "error";
							const action = active
								? t("lessonNarration.stop")
								: t(`lessonNarration.${label}`);
							return (
								<Button
									key={id}
									variant="ghost"
									className="h-auto min-h-11 justify-start px-3 py-2 text-left whitespace-normal"
									aria-label={action}
									onClick={() => toggleClip(id)}
								>
									{active ? (
										<Square aria-hidden="true" />
									) : (
										<Volume2
											aria-hidden="true"
											className={"text-sky-700 dark:text-sky-300"}
										/>
									)}
									{!active && label === "question"
										? t("lessonNarration.listen")
										: action}
								</Button>
							);
						})}
					</div>
					{playback?.status === "error" &&
						group.some(({ id }) => id === playback.id) && (
							<output className="text-sm text-zinc-600 dark:text-zinc-300">
								{t("lessonNarration.error")}
							</output>
						)}
				</div>
			</aside>
		);
	}

	return renderControls(clips);
}
