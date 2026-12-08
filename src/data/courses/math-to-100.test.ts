import { describe, expect, it } from "vitest";
import { languages } from "@/i18n/languages";
import { getMathCourse } from "./math-to-100";

describe("first learning course content", () => {
	it.each(languages)("publishes six complete lessons in %s", (language) => {
		const course = getMathCourse(language);
		expect(course.lessons).toHaveLength(6);
		expect(course.publishedLessons.map(({ id }) => id)).toEqual(
			course.lessons.map(({ id }) => id),
		);
		for (const lesson of course.publishedLessons) {
			expect(lesson.exercises).toHaveLength(6);
			expect(lesson.example.explanation.length).toBeGreaterThan(5);
		}
		const lesson = course.publishedLessons[0];
		expect(lesson.exercises).toHaveLength(6);
		expect(lesson.reviewExercises).toHaveLength(3);
		expect(lesson.example).toMatchObject({ tens: 3, ones: 4 });
		for (const exercise of [...lesson.exercises, ...lesson.reviewExercises]) {
			expect(exercise.question.title.length).toBeGreaterThan(5);
			expect(exercise.hint.length).toBeGreaterThan(5);
			expect(exercise.explanation.length).toBeGreaterThan(5);
			if (exercise.question.type === "matching") {
				for (const pair of exercise.question.pairs)
					expect(
						pair.right.split(" + ").reduce((sum, n) => sum + Number(n), 0),
					).toBe(Number(pair.left));
			}
		}
		const textAnswers = lesson.exercises
			.filter((exercise) => exercise.question.type === "text-input")
			.map((exercise) =>
				exercise.question.type === "text-input"
					? exercise.question.answers
					: [],
			);
		expect(textAnswers).toEqual([["5"], ["3"]]);
	});

	it("keeps semantic identifiers and answers stable across translations", () => {
		const signatures = languages.map((language) => {
			const course = getMathCourse(language);
			return course.publishedLessons.flatMap((lesson) =>
				lesson.exercises.map(({ id, question }) => ({
					id,
					questionId: question.id,
					type: question.type,
					answers:
						question.type === "text-input"
							? question.answers
							: "options" in question
								? question.options?.map((option) => [
										option.id,
										option.isCorrect,
									])
								: question.type === "matching"
									? question.pairs.map((pair) => pair.id)
									: [],
				})),
			);
		});
		expect(signatures[1]).toEqual(signatures[0]);
		expect(signatures[2]).toEqual(signatures[0]);
		expect(new Set(signatures[0].map((item) => item.id)).size).toBe(36);
		expect(new Set(signatures[0].map((item) => item.questionId)).size).toBe(36);
	});

	it("has the expected numeric answers for all follow-up lessons", () => {
		const answers = getMathCourse("en")
			.publishedLessons.slice(1)
			.map((lesson) =>
				lesson.exercises.map(({ question }) =>
					question.type === "text-input" ? Number(question.answers?.[0]) : null,
				),
			);
		expect(answers).toEqual([
			[270, 620, 990, 300, 700, 1000],
			[224, 421, 604, 677, 895, 1000],
			[167, 188, 279, 354, 245, 624],
			[184, 413, 237, 654, 468, 1000],
			[277, 317, 44, 6, 575, 263],
		]);
	});
});
