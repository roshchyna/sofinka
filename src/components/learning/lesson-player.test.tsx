// @vitest-environment jsdom

import {
	createMemoryHistory,
	createRootRoute,
	createRoute,
	createRouter,
	RouterProvider,
	useParams,
} from "@tanstack/react-router";
import {
	act,
	cleanup,
	fireEvent,
	render,
	screen,
	waitFor,
	within,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Question } from "@/components/questions/question-types";
import { learningCopy } from "@/data/courses/learning-copy";
import {
	FIRST_LESSON_ID,
	getMathCourse,
	MATH_COURSE_ID,
} from "@/data/courses/math-to-100";
import i18n from "@/i18n";
import { type Language, toLanguage } from "@/i18n/languages";
import { sessionKey } from "@/lib/learning/session";
import {
	LEARNING_STORAGE_KEY,
	parseLearningProgress,
} from "@/lib/learning/storage";
import { rewardCorrectAnswer } from "@/lib/reward-success";
import { CourseOverview } from "./course-overview";
import { LearningLessonPlayer } from "./lesson-player";

vi.mock("@/lib/reward-success", () => ({ rewardCorrectAnswer: vi.fn() }));

beforeEach(() => {
	window.localStorage.clear();
	vi.clearAllMocks();
	vi.spyOn(window, "scrollTo").mockImplementation(() => {});
});
afterEach(() => {
	cleanup();
	vi.restoreAllMocks();
	vi.useRealTimers();
});

function TestCourseOverview() {
	const params = useParams({ strict: false });
	return <CourseOverview language={toLanguage(params.language)} />;
}

async function renderLesson(
	language: Language = "en",
	lessonId = FIRST_LESSON_ID,
) {
	await i18n.changeLanguage(language);
	const root = createRootRoute();
	const overview = createRoute({
		getParentRoute: () => root,
		path: "/$language/learn/$courseId",
		component: TestCourseOverview,
	});
	const lesson = createRoute({
		getParentRoute: () => root,
		path: "/$language/learn/$courseId/$lessonId",
		validateSearch: (search: Record<string, unknown>): { mode?: "review" } => ({
			mode: search.mode === "review" ? "review" : undefined,
		}),
		component: () => (
			<LearningLessonPlayer
				language={toLanguage(lesson.useParams().language)}
				lessonId={lesson.useParams().lessonId}
				mode={lesson.useSearch().mode ?? "lesson"}
			/>
		),
	});
	const router = createRouter({
		routeTree: root.addChildren([overview, lesson]),
		history: createMemoryHistory({
			initialEntries: [`/${language}/learn/${MATH_COURSE_ID}/${lessonId}`],
		}),
		defaultPendingMinMs: 0,
	});
	render(<RouterProvider router={router} />);
	await screen.findByRole("heading", {
		name: getMathCourse(language).publishedLessons.find(
			({ id }) => id === lessonId,
		)?.title,
		level: 1,
	});
	return router;
}

function begin(language: Language = "en") {
	fireEvent.click(
		screen.getByRole("button", { name: learningCopy[language].start }),
	);
	fireEvent.click(
		screen.getByRole("button", { name: learningCopy[language].next }),
	);
}

function answerCorrectly(question: Question) {
	switch (question.type) {
		case "single-choice": {
			const correct = question.options.find((option) => option.isCorrect);
			fireEvent.click(screen.getByRole("radio", { name: correct?.label }));
			break;
		}
		case "multiple-choice":
			for (const option of question.options.filter(
				(option) => option.isCorrect,
			))
				fireEvent.click(screen.getByRole("checkbox", { name: option.label }));
			break;
		case "text-input": {
			const input = screen.getByRole("textbox", { name: question.title });
			expect(input.getAttribute("inputmode")).toBe("numeric");
			fireEvent.change(input, { target: { value: question.answers?.[0] } });
			fireEvent.keyDown(input, { key: "Enter" });
			return;
		}
		case "matching": {
			const left = screen.getByRole("group", {
				name: i18n.t("questionCard.matchingLeftTitle"),
			});
			const right = screen.getByRole("group", {
				name: i18n.t("questionCard.matchingRightTitle"),
			});
			for (const pair of question.pairs) {
				fireEvent.click(within(left).getByRole("button", { name: pair.left }));
				fireEvent.click(
					within(right).getByRole("button", { name: pair.right }),
				);
			}
			break;
		}
		default:
			throw new Error(
				`Unexpected first-lesson question type: ${question.type}`,
			);
	}
	fireEvent.click(screen.getByRole("button", { name: i18n.t("common.check") }));
}

describe("learning lesson interaction", () => {
	it("plays the current narration and stops it when the lesson advances", async () => {
		const played: HTMLMediaElement[] = [];
		vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(function (
			this: HTMLMediaElement,
		) {
			played.push(this);
			return Promise.resolve();
		});
		const pause = vi
			.spyOn(HTMLMediaElement.prototype, "pause")
			.mockImplementation(() => {});
		vi.spyOn(HTMLMediaElement.prototype, "load").mockImplementation(() => {});
		await renderLesson("ua");
		const copy = learningCopy.ua;
		const mascot = () => screen.getByRole("img", { name: "Помічниця Муза" });

		expect(played).toHaveLength(0);
		fireEvent.click(screen.getByRole("button", { name: "Послухати" }));
		expect(played[0].getAttribute("src")).toBe(
			"/audio/grade-3/tens-and-ones/ua/lesson_goal.mp3",
		);
		expect(mascot().querySelector('[data-state="speaking"]')).toBeNull();
		fireEvent.playing(played[0]);
		expect(mascot().querySelector('[data-state="speaking"]')).not.toBeNull();
		fireEvent.click(screen.getByRole("button", { name: copy.start }));
		expect(pause.mock.contexts).toContain(played[0]);

		fireEvent.click(screen.getByRole("button", { name: "Послухати" }));
		expect(played[1].getAttribute("src")).toContain("example_34_explanation");
		fireEvent.ended(played[1]);
		expect(screen.getByRole("button", { name: "Послухати" })).toBeDefined();
		fireEvent.click(screen.getByRole("button", { name: copy.next }));

		fireEvent.click(
			screen.getByRole("button", { name: "Послухати запитання" }),
		);
		expect(played[2].getAttribute("src")).toContain("split_34_question");
		fireEvent.click(screen.getByRole("button", { name: copy.hint }));
		fireEvent.click(screen.getByRole("button", { name: "Послухати підказку" }));
		expect(pause.mock.contexts).toContain(played[2]);
		expect(played[3].getAttribute("src")).toContain("split_34_hint");

		answerCorrectly(
			getMathCourse("ua").publishedLessons[0].exercises[0].question,
		);
		expect(pause.mock.contexts).toContain(played[3]);
		fireEvent.click(
			screen.getByRole("button", { name: "Послухати пояснення" }),
		);
		expect(played[4].getAttribute("src")).toContain("split_34_explanation");
		fireEvent.playing(played[4]);
		fireEvent.click(screen.getByRole("button", { name: copy.next }));
		expect(pause.mock.contexts).toContain(played[4]);
		fireEvent.click(
			screen.getByRole("button", { name: "Послухати запитання" }),
		);
		expect(played[5].getAttribute("src")).toContain("tens_52_question");
	});

	it("can retry a failed clip and stop it manually", async () => {
		const play = vi
			.spyOn(HTMLMediaElement.prototype, "play")
			.mockRejectedValueOnce(new Error("playback failed"))
			.mockResolvedValue(undefined);
		vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
		vi.spyOn(HTMLMediaElement.prototype, "load").mockImplementation(() => {});
		await renderLesson();
		fireEvent.click(screen.getByRole("button", { name: "Listen" }));
		expect(
			await screen.findByText("The audio couldn’t play. Try again."),
		).toBeDefined();
		fireEvent.click(screen.getByRole("button", { name: "Listen" }));
		expect(
			screen.queryByText("The audio couldn’t play. Try again."),
		).toBeNull();
		fireEvent.click(screen.getByRole("button", { name: "Stop audio" }));
		expect(play).toHaveBeenCalledTimes(2);
		expect(screen.getByRole("button", { name: "Listen" })).toBeDefined();
	});

	it.each([
		"en",
		"ua",
		"ru",
	] as const)("finishes the six-question lesson and offers review in %s", async (language) => {
		vi.setSystemTime(new Date(2027, 0, 7, 12));
		const played: HTMLMediaElement[] = [];
		vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(function (
			this: HTMLMediaElement,
		) {
			played.push(this);
			return Promise.resolve();
		});
		vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
		vi.spyOn(HTMLMediaElement.prototype, "load").mockImplementation(() => {});
		await renderLesson(language);
		expect(
			document.querySelector("[data-accessory='santa-hat']"),
		).not.toBeNull();
		const t = i18n.getFixedT(language);
		const copy = learningCopy[language];
		const playClip = (label: string, id: string) => {
			fireEvent.click(screen.getByRole("button", { name: label }));
			expect(played.at(-1)?.getAttribute("src")).toBe(
				`/audio/grade-3/tens-and-ones/${language}/${id}.mp3`,
			);
		};
		begin(language);
		expect(document.querySelector("[data-accessory]")).toBeNull();
		const lesson = getMathCourse(language).publishedLessons[0];
		const prefixes = [
			"split_34",
			"tens_52",
			"match_parts",
			"explain_67",
			"ones_83",
			"pencils_38",
		];
		for (const [index, exercise] of lesson.exercises.entries()) {
			const prefix = prefixes[index];
			playClip(t("lessonNarration.question"), `${prefix}_question`);
			fireEvent.click(screen.getByRole("button", { name: copy.hint }));
			playClip(t("lessonNarration.hint"), `${prefix}_hint`);
			answerCorrectly(exercise.question);
			expect(screen.getByText(exercise.explanation)).toBeDefined();
			playClip(t("lessonNarration.explanation"), `${prefix}_explanation`);
			fireEvent.click(
				screen.getByRole("button", {
					name: index === 5 ? copy.finish : copy.next,
				}),
			);
		}
		expect(
			await screen.findByRole("heading", { name: copy.summary }),
		).toBeDefined();
		expect(
			document.querySelector("[data-accessory='santa-hat']"),
		).not.toBeNull();
		expect(screen.getByText("6 / 6")).toBeDefined();
		expect(screen.getByText("0 / 6")).toBeDefined();
		playClip(t("lessonNarration.listen"), "lesson_final");
		const progress = parseLearningProgress(
			window.localStorage.getItem(LEARNING_STORAGE_KEY) ?? "",
		);
		expect(progress?.sessions[sessionKey(lesson.id, "lesson")].status).toBe(
			"completed",
		);
		expect(progress?.attempts).toHaveLength(6);
		fireEvent.click(screen.getByRole("button", { name: copy.review }));
		expect(await screen.findByRole("radio", { name: "40 + 7" })).toBeDefined();
		expect(screen.getByLabelText(t("home.mascotAria"))).toBeDefined();
	});

	it.each(
		(["en", "ru"] as const).flatMap((language) =>
			getMathCourse(language)
				.publishedLessons.slice(1)
				.map((lesson) => ({ language, lesson })),
		),
	)("plays $language narration through the summary for $lesson.id", async ({
		language,
		lesson,
	}) => {
		const play = vi
			.spyOn(HTMLMediaElement.prototype, "play")
			.mockResolvedValue(undefined);
		vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
		vi.spyOn(HTMLMediaElement.prototype, "load").mockImplementation(() => {});
		await renderLesson(language, lesson.id);
		const t = i18n.getFixedT(language);
		const copy = learningCopy[language];
		const prefix = lesson.id.replaceAll("-", "_");
		const playClip = (label: string, clip: string) => {
			fireEvent.click(screen.getByRole("button", { name: t(label) }));
			const audio = play.mock.contexts.at(-1) as HTMLMediaElement;
			expect(audio.getAttribute("src")).toBe(
				`/audio/grade-3/${lesson.id}/${language}/${prefix}_${clip}.mp3`,
			);
		};
		playClip("lessonNarration.listen", "v2_goal");
		fireEvent.click(screen.getByRole("button", { name: copy.start }));
		playClip("lessonNarration.listen", "v2_example");
		fireEvent.click(screen.getByRole("button", { name: copy.next }));
		for (const [index, exercise] of lesson.exercises.entries()) {
			const clip = `grade_3_exercise_${index + 1}`;
			playClip("lessonNarration.question", `${clip}_question`);
			fireEvent.click(screen.getByRole("button", { name: copy.hint }));
			playClip("lessonNarration.hint", `${clip}_hint`);
			answerCorrectly(exercise.question);
			playClip("lessonNarration.explanation", `${clip}_explanation`);
			fireEvent.click(
				screen.getByRole("button", {
					name: index === lesson.exercises.length - 1 ? copy.finish : copy.next,
				}),
			);
		}
		playClip("lessonNarration.listen", "v2_final");
		fireEvent.click(screen.getByRole("button", { name: copy.review }));
		await screen.findByRole("button", { name: t("lessonNarration.question") });
		playClip("lessonNarration.question", "grade_3_exercise_4_question");
	});

	it("restores checked feedback and the following question without another reward", async () => {
		await renderLesson();
		begin();
		answerCorrectly(
			getMathCourse("en").publishedLessons[0].exercises[0].question,
		);
		expect(rewardCorrectAnswer).toHaveBeenCalledTimes(1);
		cleanup();
		await renderLesson();
		expect(screen.getByText(learningCopy.en.correct)).toBeDefined();
		expect(screen.queryByRole("radio")).toBeNull();
		expect(rewardCorrectAnswer).toHaveBeenCalledTimes(1);
		fireEvent.click(screen.getByRole("button", { name: learningCopy.en.next }));
		expect(
			screen.getByRole("textbox", {
				name: getMathCourse("en").publishedLessons[0].exercises[1].question
					.title,
			}),
		).toBeDefined();
	});

	it("preserves the current exercise and help when the route language changes", async () => {
		const router = await renderLesson();
		begin();
		const firstQuestion = getMathCourse("en").publishedLessons[0].exercises[0];
		const card = within(
			screen.getByRole("group", { name: firstQuestion.question.title }),
		);
		const listen = card.getByRole("button", { name: "Listen to the question" });
		const firstAnswer = card.getAllByRole("radio")[0];
		const hint = card.getByRole("button", { name: learningCopy.en.hint });
		const check = card.getByRole("button", { name: "Check" });
		for (const [before, after] of [
			[listen, firstAnswer],
			[firstAnswer, hint],
			[hint, check],
		]) {
			expect(before.compareDocumentPosition(after)).toBe(
				Node.DOCUMENT_POSITION_FOLLOWING,
			);
		}
		expect(
			card.queryByRole("button", { name: "Listen to the hint" }),
		).toBeNull();
		expect(card.queryByText(learningCopy.en.viewExample)).toBeNull();
		fireEvent.click(hint);
		expect(card.getByText(firstQuestion.hint)).toBeDefined();
		expect(
			within(listen.closest("aside") as HTMLElement).getByRole("button", {
				name: "Listen to the hint",
			}),
		).toBeDefined();
		const example = card.getByText(learningCopy.en.viewExample);
		fireEvent.click(example);
		expect(example.closest("details")?.open).toBe(true);
		expect(
			card.getByRole("img", { name: learningCopy.en.exampleDiagram }),
		).toBeDefined();
		await act(async () => {
			await i18n.changeLanguage("ru");
			await router.navigate({
				to: "/$language/learn/$courseId/$lessonId",
				params: {
					language: "ru",
					courseId: MATH_COURSE_ID,
					lessonId: FIRST_LESSON_ID,
				},
				search: { mode: undefined },
			});
		});
		const exercise = getMathCourse("ru").publishedLessons[0].exercises[0];
		expect(await screen.findByText(exercise.question.title)).toBeDefined();
		expect(screen.getByText(exercise.hint)).toBeDefined();
		answerCorrectly(exercise.question);
		const progress = parseLearningProgress(
			window.localStorage.getItem(LEARNING_STORAGE_KEY) ?? "",
		);
		expect(progress?.attempts).toHaveLength(1);
		expect(progress?.attempts[0].hintUsed).toBe(true);
	});

	it("keeps malformed saved data untouched while allowing a temporary lesson", async () => {
		window.localStorage.setItem(LEARNING_STORAGE_KEY, "{unreadable");
		await renderLesson();
		expect(screen.getByText(learningCopy.en.invalidStorage)).toBeDefined();
		begin();
		expect(screen.getByRole("radio", { name: "30 + 4" })).toBeDefined();
		expect(window.localStorage.getItem(LEARNING_STORAGE_KEY)).toBe(
			"{unreadable",
		);
	});

	it("reports a save failure and continues in memory", async () => {
		await renderLesson();
		vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
			throw new Error("quota");
		});
		begin();
		expect(await screen.findByText(learningCopy.en.storageError)).toBeDefined();
		answerCorrectly(
			getMathCourse("en").publishedLessons[0].exercises[0].question,
		);
		expect(screen.getByText(learningCopy.en.correct)).toBeDefined();
	});

	it("shows all six available lessons and resumes an unfinished lesson", async () => {
		const router = await renderLesson();
		begin();
		await act(async () => {
			await router.navigate({
				to: "/$language/learn/$courseId",
				params: { language: "en", courseId: MATH_COURSE_ID },
			});
		});
		expect(
			await screen.findByRole("heading", {
				name: getMathCourse("en").title,
				level: 1,
			}),
		).toBeDefined();
		expect(screen.queryByText(learningCopy.en.comingSoon)).toBeNull();
		expect(
			screen.getAllByRole("link", { name: learningCopy.en.start }),
		).toHaveLength(5);
		expect(
			screen.getAllByRole("link", { name: learningCopy.en.resume }).length,
		).toBeGreaterThan(0);
		fireEvent.click(
			screen.getAllByRole("link", { name: learningCopy.en.resume })[0],
		);
		await waitFor(() =>
			expect(screen.getByRole("radio", { name: "30 + 4" })).toBeDefined(),
		);
	});
});
