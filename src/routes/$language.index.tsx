import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";

import { HomeMascot } from "@/components/home-mascot";
import { HomeSnowflakes } from "@/components/home-snowflakes";
import { useMuzaAssistantContext } from "@/components/muza-assistant/context";
import { QuestionRenderer } from "@/components/questions/question-renderer";
import { learningCopy } from "@/data/courses/learning-copy";
import { FIRST_LESSON_ID, getMathCourse } from "@/data/courses/math-to-100";
import { getHomeQuestions } from "@/data/home-questions";
import { toLanguage } from "@/i18n/languages";
import { sessionKey } from "@/lib/learning/session";
import { useLearningProgress } from "@/lib/learning/use-learning-session";
import { useChildAge } from "@/lib/use-child-age";
import { useSeasonalDecoration } from "@/lib/use-seasonal-decoration";
import { Button } from "@/ui/button";
import { Card, CardDescription, CardTitle } from "@/ui/card";
import { cn } from "@/utils/twMerge";

export const Route = createFileRoute("/$language/")({
	component: HomePage,
});

function HomePage() {
	const { i18n, t } = useTranslation();
	const language = toLanguage(i18n.resolvedLanguage ?? i18n.language);
	const copy = learningCopy[language];
	const { progress } = useLearningProgress();
	const course = getMathCourse(language);
	const nextLesson = course.publishedLessons.find(
		(lesson) =>
			progress?.sessions[sessionKey(lesson.id, "lesson")]?.status !==
			"completed",
	);
	const lesson = nextLesson ?? course.publishedLessons[0];
	const isReview = !nextLesson;
	const isStarted =
		progress?.sessions[sessionKey(lesson.id, "lesson")]?.status === "active";
	const isFirstLesson = lesson.id === FIRST_LESSON_ID;
	const age = useChildAge();
	const questions = getHomeQuestions(language, age);
	const { isOpen: isMuzaAssistantOpen } = useMuzaAssistantContext();
	const decoration = useSeasonalDecoration();
	const mascotPointerEvents = isMuzaAssistantOpen
		? "pointer-events-none"
		: "pointer-events-auto";

	return (
		<>
			{decoration?.snowflakes && <HomeSnowflakes />}
			<Card className="mx-auto mb-6 flex w-full max-w-5xl flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
				<div className="grid gap-2">
					<p className="font-medium text-pink-700 text-sm dark:text-pink-300">
						{copy.eyebrow}
					</p>
					<CardTitle>{lesson.title}</CardTitle>
					<CardDescription className="text-base">
						{isFirstLesson ? t("home.firstLessonGoal") : lesson.goal}
					</CardDescription>
				</div>
				<Button asChild className="shrink-0" size="2xl">
					<Link
						to="/$language/learn/$courseId/$lessonId"
						params={{
							language,
							courseId: course.id,
							lessonId: lesson.id,
						}}
						search={{
							mode: isReview ? "review" : undefined,
						}}
					>
						{isReview
							? copy.review
							: isStarted
								? copy.resume
								: isFirstLesson
									? t("home.startFirstLesson")
									: copy.start}
						<ArrowRight aria-hidden="true" />
					</Link>
				</Button>
			</Card>

			<div className="mx-auto w-full max-w-5xl flex-1">
				<div className="columns-1 gap-6 md:columns-2">
					{questions.map((question) => (
						<div
							className="mb-6 break-inside-avoid"
							key={`${language}-${age}-${question.id}`}
						>
							<QuestionRenderer
								question={{
									...question,
									eyebrow: t(`questionTypes.${question.type}`),
								}}
							/>
						</div>
					))}
				</div>
			</div>

			<div
				className={cn(
					"pointer-events-none fixed inset-x-0 bottom-3 z-20 transition-all duration-300 ease-out sm:bottom-6",
					isMuzaAssistantOpen
						? "translate-y-2 opacity-0"
						: "translate-y-0 opacity-100",
				)}
				aria-hidden={isMuzaAssistantOpen}
			>
				<div className="relative mx-auto w-full max-w-5xl px-6">
					<HomeMascot
						accessory={decoration?.accessory}
						className={cn(
							"fixed bottom-3 left-6 xl:hidden sm:bottom-6 sm:left-6",
							mascotPointerEvents,
						)}
					/>

					<div className="absolute right-full bottom-0 hidden pr-3 xl:block">
						<HomeMascot
							accessory={decoration?.accessory}
							className={mascotPointerEvents}
						/>
					</div>
				</div>
			</div>
		</>
	);
}
