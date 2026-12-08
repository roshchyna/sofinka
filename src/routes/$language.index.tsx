import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import { HomeMascot } from "@/components/home-mascot";
import { useMuzaAssistantContext } from "@/components/muza-assistant/context";
import { QuestionRenderer } from "@/components/questions/question-renderer";
import type { Question } from "@/components/questions/question-types";
import { learningCopy } from "@/data/courses/learning-copy";
import { FIRST_LESSON_ID, getMathCourse } from "@/data/courses/math-to-100";
import { getDefaultQuestions } from "@/data/default-questions";
import { toLanguage } from "@/i18n/languages";
import { sessionKey } from "@/lib/learning/session";
import { useLearningProgress } from "@/lib/learning/use-learning-session";
import { getQuestions, QUESTIONS_CHANGED_EVENT } from "@/lib/questions-storage";
import { Button } from "@/ui/button";
import { Card, CardDescription, CardTitle } from "@/ui/card";
import { Loader } from "@/ui/loader";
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
	const [questions, setQuestions] = useState<Question[]>(() =>
		getDefaultQuestions(language),
	);
	const { isOpen: isMuzaAssistantOpen } = useMuzaAssistantContext();

	useEffect(() => {
		const syncQuestions = () => setQuestions(getQuestions(language));

		syncQuestions();
		window.addEventListener(QUESTIONS_CHANGED_EVENT, syncQuestions);
		window.addEventListener("storage", syncQuestions);

		return () => {
			window.removeEventListener(QUESTIONS_CHANGED_EVENT, syncQuestions);
			window.removeEventListener("storage", syncQuestions);
		};
	}, [language]);

	return (
		<>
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

			<section className="flex flex-1">
				<div className="relative mx-auto w-full max-w-5xl columns-1 gap-6 md:columns-2">
					{questions.length ? (
						questions.map((question, index) => (
							<div className="mb-6 break-inside-avoid" key={question.id}>
								<QuestionRenderer
									question={{
										...question,
										eyebrow: t("home.questionEyebrow", { number: index + 1 }),
									}}
								/>
							</div>
						))
					) : (
						<div className="absolute inset-0 flex items-center justify-center rounded-lg">
							<Loader />
						</div>
					)}
				</div>
			</section>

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
						className={cn(
							"fixed bottom-3 left-6 xl:hidden sm:bottom-6 sm:left-6",
							isMuzaAssistantOpen
								? "pointer-events-none"
								: "pointer-events-auto",
						)}
					/>

					<div
						className={cn(
							"absolute right-full bottom-0 hidden pr-3 xl:block",
							isMuzaAssistantOpen
								? "pointer-events-none"
								: "pointer-events-auto",
						)}
					>
						<HomeMascot />
					</div>
				</div>
			</div>
		</>
	);
}
