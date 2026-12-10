import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Lightbulb } from "lucide-react";
import { type ReactNode, useEffect, useRef } from "react";
import { LearningStorageNotice } from "@/components/learning/learning-status";
import {
	getExerciseNarrationPrefix,
	LessonNarration,
	type NarrationClip,
} from "@/components/learning/lesson-narration";
import { LessonSummary } from "@/components/learning/lesson-summary";
import { WorkedExample } from "@/components/learning/worked-example";
import { QuestionRenderer } from "@/components/questions/question-renderer";
import type { QuestionAnswerResult } from "@/components/questions/question-types";
import { learningCopy } from "@/data/courses/learning-copy";
import {
	FIRST_LESSON_ID,
	getLearningExercise,
	getLearningLesson,
	getMathCourse,
} from "@/data/courses/math-to-100";
import type { Language } from "@/i18n/languages";
import { createLearningSession, sessionKey } from "@/lib/learning/session";
import type {
	LearningAttempt,
	LearningExercise,
	LearningLesson,
	SessionMode,
} from "@/lib/learning/types";
import { useLearningProgress } from "@/lib/learning/use-learning-session";
import { Button } from "@/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/ui/card";
import { Loader } from "../../ui/loader";

function answerLabel(exercise: LearningExercise, attempt: LearningAttempt) {
	const question = exercise.question;
	const value = attempt.value;
	if (
		question.type === "matching" &&
		typeof value === "object" &&
		!Array.isArray(value)
	) {
		return question.pairs
			.map(
				(pair) =>
					`${pair.left} → ${question.pairs.find((option) => option.id === value[pair.id])?.right ?? "—"}`,
			)
			.join("; ");
	}
	if ("options" in question && question.options) {
		const ids =
			typeof value === "string" ? [value] : Array.isArray(value) ? value : [];
		return ids
			.map(
				(id) =>
					question.options?.find((option) => option.id === id)?.label ?? id,
			)
			.join("; ");
	}
	return typeof value === "string" ? value : "";
}

function ExerciseStep({
	exercise,
	lesson,
	language,
	attempt,
	hinted,
	narration,
	nextAction,
	onHint,
	onAnswer,
}: {
	exercise: LearningExercise;
	lesson: LearningLesson;
	language: Language;
	attempt: LearningAttempt | undefined;
	hinted: boolean;
	narration: ReactNode;
	nextAction: ReactNode;
	onHint: () => void;
	onAnswer: (result: QuestionAnswerResult) => void;
}) {
	const copy = learningCopy[language];
	if (attempt)
		return (
			<Card className="rounded-2xl">
				<CardHeader>
					<h2 className="font-semibold text-2xl">
						{attempt.isCorrect ? copy.correct : copy.incorrect}
					</h2>
					<p className="leading-relaxed">{exercise.question.title}</p>
				</CardHeader>
				<CardContent className="grid gap-4">
					<p className="break-words text-sm text-zinc-600 dark:text-zinc-400">
						{copy.yourAnswer}: {answerLabel(exercise, attempt)}
					</p>
					<h3 className="font-semibold">{copy.explanation}</h3>
					<p className="leading-relaxed">{exercise.explanation}</p>
					{narration}
				</CardContent>
				<CardFooter className="flex-col items-stretch">{nextAction}</CardFooter>
			</Card>
		);
	return (
		<QuestionRenderer
			question={exercise.question}
			allowRetry={false}
			onAnswer={onAnswer}
			lessonLayout={{
				narration,
				help: (
					<div className="grid gap-2">
						<Button
							variant="outline"
							className="h-auto min-h-11 justify-self-start whitespace-normal"
							onClick={onHint}
							aria-expanded={hinted}
							aria-controls="learning-hint"
							disabled={hinted}
						>
							<Lightbulb aria-hidden="true" />
							{copy.hint}
						</Button>
						<div id="learning-hint" hidden={!hinted}>
							{hinted && (
								<div className="grid gap-2">
									<output className="rounded-lg bg-amber-50 p-4 leading-relaxed text-amber-950 dark:bg-amber-950/40 dark:text-amber-100">
										{exercise.hint}
									</output>
									<details>
										<summary className="min-h-11 cursor-pointer py-2 font-medium underline-offset-4 hover:underline">
											{copy.viewExample}
										</summary>
										<p className="mb-3 text-sm text-zinc-500 dark:text-zinc-400">
											{copy.exampleHelp}
										</p>
										<WorkedExample lesson={lesson} language={language} />
									</details>
								</div>
							)}
						</div>
					</div>
				),
			}}
		/>
	);
}

export function LearningLessonPlayer({
	language,
	lessonId,
	mode,
}: {
	language: Language;
	lessonId: string;
	mode: SessionMode;
}) {
	const course = getMathCourse(language);
	const copy = learningCopy[language];
	const navigate = useNavigate();
	const { progress, dispatch, storageStatus } = useLearningProgress();
	const heading = useRef<HTMLDivElement>(null);
	const key = sessionKey(lessonId, mode);
	const session = progress?.sessions[key];
	const currentLesson = getLearningLesson(course, lessonId);
	const lesson =
		session?.lessonVersion === 1 && currentLesson?.version !== 1
			? getLearningLesson(getMathCourse(language, 1), lessonId)
			: currentLesson;
	const attempt = progress?.attempts.find(
		(item) => item.id === `${session?.id}:${session?.currentStepId}`,
	);
	const currentStepId = session?.currentStepId;
	const status = session?.status;
	const attemptId = attempt?.id;
	useEffect(() => {
		if (currentStepId || status === "completed" || attemptId)
			heading.current?.focus();
	}, [currentStepId, status, attemptId]);
	if (!lesson) return <p>{copy.unavailable}</p>;

	function start(nextMode: SessionMode = mode) {
		if (!currentLesson || !progress) return;
		const nextSession = createLearningSession(
			currentLesson,
			nextMode,
			crypto.randomUUID(),
			Date.now(),
			progress.reviews[currentLesson.skillId]?.count ?? 0,
		);
		dispatch({ type: "start", session: nextSession });
		if (nextMode !== mode)
			void navigate({
				to: "/$language/learn/$courseId/$lessonId",
				params: { language, courseId: course.id, lessonId },
				search: { mode: "review" },
				replace: true,
			});
	}

	const stepIndex = session?.stepIds.indexOf(session.currentStepId) ?? 0;
	const exercise = session
		? getLearningExercise(lesson, session.currentStepId)
		: undefined;
	const hinted =
		exercise !== undefined &&
		(session?.hintedExerciseIds.includes(exercise.id) ?? false);
	const isWarmUp = lesson.id === FIRST_LESSON_ID;
	const hasReviewNarration = language === "en" || language === "ru";
	const clipPrefix = `${lesson.id.replaceAll("-", "_")}_v${lesson.version}`;
	let clips: NarrationClip[] | undefined;
	if (progress && (isWarmUp || hasReviewNarration)) {
		clips = [];
		if (
			exercise &&
			(mode === "lesson" || hasReviewNarration) &&
			status !== "completed"
		) {
			const prefix = getExerciseNarrationPrefix(exercise.id);
			if (attempt) {
				if (isWarmUp) {
					clips.push({
						id: attempt.isCorrect ? "correct_feedback" : "incorrect_feedback",
						label: "feedback",
					});
				}
				clips.push({ id: `${prefix}_explanation`, label: "explanation" });
			} else {
				clips.push({ id: `${prefix}_question`, label: "question" });
				if (hinted) clips.push({ id: `${prefix}_hint`, label: "hint" });
			}
		} else if (mode === "lesson") {
			const stage =
				status === "completed" ? "final" : session ? "example" : "goal";
			const warmUpClips = {
				goal: "lesson_goal",
				example: "example_34_explanation",
				final: "lesson_final",
			};
			clips.push({
				id: isWarmUp ? warmUpClips[stage] : `${clipPrefix}_${stage}`,
				label: "listen",
			});
		}
	}
	const narration = clips && (
		<LessonNarration
			key={`${lesson.id}:${lesson.version}:${language}:${mode}:${status ?? ""}:${currentStepId ?? "intro"}:${attemptId ?? ""}`}
			language={language}
			lessonId={lesson.id}
			clips={clips}
			featured={!session || status === "completed"}
		/>
	);
	const nextAction = session && (
		<Button
			className="sm:min-w-44 sm:self-end"
			size="2xl"
			onClick={() => dispatch({ type: "next", key, now: Date.now() })}
		>
			{stepIndex === session.stepIds.length - 1 ? copy.finish : copy.next}
			<ArrowRight aria-hidden="true" />
		</Button>
	);
	return (
		<section
			className="mx-auto grid w-full max-w-2xl gap-5 pb-6"
			aria-label={lesson.title}
		>
			<Link
				to="/$language/learn/$courseId"
				params={{ language, courseId: course.id }}
				className="flex min-h-11 w-fit items-center gap-2 text-sm text-zinc-600 underline-offset-4 hover:underline dark:text-zinc-300"
			>
				<ArrowLeft aria-hidden="true" className="size-4" />
				{copy.back}
			</Link>
			<div ref={heading} tabIndex={-1} className="outline-none">
				{!progress ? (
					<div className="grid min-h-64 w-full place-items-center">
						<Loader />
					</div>
				) : !session ? (
					<Card className="rounded-2xl">
						<CardHeader className="gap-4">
							<p className="text-pink-700 text-sm dark:text-pink-300">
								{copy.eyebrow}
							</p>
							<h1 className="font-semibold text-3xl">{lesson.title}</h1>
							{narration}
							<h2 className="font-semibold">{copy.goal}</h2>
							<p className="leading-relaxed">{lesson.goal}</p>
						</CardHeader>
						<CardContent className="grid gap-5">
							<p className="leading-relaxed text-zinc-600 dark:text-zinc-400">
								{mode === "review" ? copy.reviewDetails : copy.lessonDetails}
							</p>
							<Button
								className="sm:min-w-44 sm:justify-self-end"
								size="2xl"
								onClick={() => start()}
							>
								{mode === "review" ? copy.newReview : copy.start}
								<ArrowRight aria-hidden="true" />
							</Button>
						</CardContent>
					</Card>
				) : session.status === "completed" ? (
					<LessonSummary
						language={language}
						session={session}
						attempts={progress.attempts.filter(
							(item) => item.sessionId === session.id,
						)}
						narration={narration}
						onReview={() => start("review")}
					/>
				) : (
					<div className="grid gap-5">
						<header className="grid gap-3">
							<h1 className="font-semibold text-2xl">{lesson.title}</h1>
							<p className="text-sm text-zinc-500 dark:text-zinc-400">
								{copy.step} {stepIndex + 1} {copy.of} {session.stepIds.length}
								{mode === "review" ? ` · ${copy.review}` : ""}
							</p>
							<progress
								aria-label={lesson.title}
								className="h-2 w-full accent-pink-600"
								max={session.stepIds.length}
								value={stepIndex + (attempt ? 1 : 0)}
							/>
						</header>
						{exercise ? (
							<ExerciseStep
								key={exercise.id}
								exercise={exercise}
								lesson={lesson}
								language={language}
								attempt={attempt}
								hinted={hinted}
								narration={narration}
								nextAction={nextAction}
								onHint={() => dispatch({ type: "hint", key })}
								onAnswer={(result) =>
									dispatch({ type: "answer", key, result, now: Date.now() })
								}
							/>
						) : (
							<WorkedExample
								lesson={lesson}
								language={language}
								narration={narration}
								action={nextAction}
							/>
						)}
					</div>
				)}
			</div>
			<LearningStorageNotice language={language} status={storageStatus} />
			{storageStatus === "saved" && (
				<p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
					{copy.paused}
				</p>
			)}
		</section>
	);
}
