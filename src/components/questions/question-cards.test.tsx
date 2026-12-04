// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MultipleChoiceQuestionCard } from "@/components/questions/multiple-choice-question-card";
import { OddOneOutQuestionCard } from "@/components/questions/odd-one-out-question-card";
import { QuestionRenderer } from "@/components/questions/question-renderer";
import { TextInputQuestionCard } from "@/components/questions/text-input-question-card";
import { TrueFalseQuestionCard } from "@/components/questions/true-false-question-card";
import i18n from "@/i18n";

const { rewardCorrectAnswerMock } = vi.hoisted(() => ({
	rewardCorrectAnswerMock: vi.fn(),
}));

vi.mock("@/lib/reward-success", () => ({
	rewardCorrectAnswer: rewardCorrectAnswerMock,
}));

describe("question card smoke tests", () => {
	beforeEach(async () => {
		await i18n.changeLanguage("ru");
		rewardCorrectAnswerMock.mockClear();
	});

	afterEach(() => {
		cleanup();
		rewardCorrectAnswerMock.mockClear();
	});

	it("reports an image-choice result through the shared renderer", () => {
		const onAnswer = vi.fn();
		render(
			<QuestionRenderer
				allowRetry={false}
				onAnswer={onAnswer}
				question={{
					id: 77,
					type: "image-choice",
					title: "Choose the circle",
					options: [
						{
							id: "circle",
							label: "Circle",
							imageSrc: "/quiz/circle.svg",
							imageAlt: "Blue circle",
							isCorrect: true,
						},
						{
							id: "square",
							label: "Square",
							imageSrc: "/quiz/square.svg",
							imageAlt: "Green square",
							isCorrect: false,
						},
					],
				}}
			/>,
		);
		fireEvent.click(screen.getByRole("radio", { name: /Circle/ }));
		fireEvent.click(screen.getByRole("button", { name: "Проверить" }));
		expect(onAnswer).toHaveBeenCalledExactlyOnceWith({
			questionId: 77,
			isCorrect: true,
			value: "circle",
		});
		expect(
			screen.queryByRole("button", { name: "Попробовать ещё раз" }),
		).toBeNull();
	});

	it("accepts odd-one-out answer by isCorrect", () => {
		render(
			<OddOneOutQuestionCard
				question={{
					id: 1,
					type: "odd-one-out",
					title: "Какое животное не умеет летать?",
					options: [
						{ id: "sparrow", label: "Воробей", isCorrect: false },
						{ id: "penguin", label: "Пингвин", isCorrect: true },
					],
				}}
			/>,
		);

		fireEvent.click(screen.getByRole("radio", { name: "Пингвин" }));
		fireEvent.click(screen.getByRole("button", { name: "Проверить" }));

		expect(
			screen.getByRole("radio", {
				name: /Пингвин.*Правильный вариант\./,
			}),
		).toBeTruthy();
		expect(rewardCorrectAnswerMock).toHaveBeenCalledTimes(1);
	});

	it("exposes multiple-choice options as checkboxes", () => {
		render(
			<MultipleChoiceQuestionCard
				question={{
					id: 1,
					type: "multiple-choice",
					title: "Какие числа чётные?",
					options: [
						{ id: "two", label: "2", isCorrect: true },
						{ id: "four", label: "4", isCorrect: true },
						{ id: "five", label: "5", isCorrect: false },
					],
				}}
			/>,
		);

		const two = screen.getByRole("checkbox", { name: "2" });
		const four = screen.getByRole("checkbox", { name: "4" });

		expect(two.getAttribute("aria-checked")).toBe("false");

		fireEvent.click(two);
		fireEvent.click(four);
		fireEvent.click(screen.getByRole("button", { name: "Проверить" }));

		expect(
			screen.getByRole("checkbox", {
				name: /2.*Правильный вариант\./,
				checked: true,
			}),
		).toBeTruthy();
		expect(
			screen.getByRole("checkbox", {
				name: /4.*Правильный вариант\./,
				checked: true,
			}),
		).toBeTruthy();
		expect(rewardCorrectAnswerMock).toHaveBeenCalledTimes(1);
	});

	it("accepts true-false answer from options.isCorrect", () => {
		render(
			<TrueFalseQuestionCard
				question={{
					id: 1,
					type: "true-false",
					title: "Солнце - звезда.",
					options: [
						{ id: "true", label: "Правда", isCorrect: true },
						{ id: "false", label: "Неправда", isCorrect: false },
					],
				}}
			/>,
		);

		fireEvent.click(screen.getByRole("radio", { name: "Правда" }));
		fireEvent.click(screen.getByRole("button", { name: "Проверить" }));

		expect(
			screen.getByRole("radio", {
				name: /Правда.*Правильный вариант\./,
				checked: true,
			}),
		).toBeTruthy();

		expect(rewardCorrectAnswerMock).toHaveBeenCalledTimes(1);
	});

	it("accepts text-input answer from options.isCorrect label", () => {
		render(
			<TextInputQuestionCard
				question={{
					id: 1,
					type: "text-input",
					title: "Как называется детёныш кошки?",
					options: [
						{ id: "kitten", label: "котёнок", isCorrect: true },
						{ id: "cat", label: "кошка", isCorrect: false },
					],
				}}
			/>,
		);

		fireEvent.change(
			screen.getByRole("textbox", { name: "Как называется детёныш кошки?" }),
			{
				target: { value: "котёнок" },
			},
		);
		fireEvent.click(screen.getByRole("button", { name: "Проверить" }));

		expect(
			screen.getByRole<HTMLInputElement>("textbox", {
				name: "Как называется детёныш кошки?",
			}).disabled,
		).toBe(true);
		expect(rewardCorrectAnswerMock).toHaveBeenCalledTimes(1);
	});
});
