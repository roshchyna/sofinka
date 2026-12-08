import type { Question } from "@/components/questions/question-types";
import type { Language } from "@/i18n/languages";
import { getDefaultQuestions } from "./default-questions";

const copy = {
	en: {
		statement: (card: string, value: number) => `${card} shows ${value}.`,
		odd: "Which card shows a different number?",
		count: (card: string) => `What number does ${card} show?`,
		choose: (target: string) => `Which cards show ${target}?`,
		match: "Match each card to its number.",
		order: "Put the numbers in order from least to greatest.",
		sort: "Sort the cards into two groups.",
		below: (limit: number) => `Less than ${limit}`,
		rest: (limit: number) => `${limit} or more`,
		input: (card: string) => `Type the number shown by ${card}.`,
	},
	ua: {
		statement: (card: string, value: number) =>
			`${card} показує число ${value}.`,
		odd: "Яка картка показує інше число?",
		count: (card: string) => `Яке число показує ${card}?`,
		choose: (target: string) => `На яких картках показано ${target}?`,
		match: "З’єднай кожну картку з її числом.",
		order: "Розташуй числа від найменшого до найбільшого.",
		sort: "Розклади картки на дві групи.",
		below: (limit: number) => `Менше ніж ${limit}`,
		rest: (limit: number) => `${limit} або більше`,
		input: (card: string) => `Запиши число, яке показує ${card}.`,
	},
	ru: {
		statement: (card: string, value: number) =>
			`${card} показывает число ${value}.`,
		odd: "Какая карточка показывает другое число?",
		count: (card: string) => `Какое число показывает ${card}?`,
		choose: (target: string) => `На каких карточках показано ${target}?`,
		match: "Соедини каждую карточку с её числом.",
		order: "Расположи числа от наименьшего к наибольшему.",
		sort: "Разложи карточки на две группы.",
		below: (limit: number) => `Меньше ${limit}`,
		rest: (limit: number) => `${limit} или больше`,
		input: (card: string) => `Введи число, которое показывает ${card}.`,
	},
};

interface AgeExamples {
	// Values are in ascending order. The fourth card repeats the middle value.
	values: [number, number, number];
	cards: [string, string, string, string];
	statementValue: number;
}

const examples: Partial<Record<number, AgeExamples>> = {
	3: {
		statementValue: 1,
		values: [1, 2, 3],
		cards: ["🍎", "🍎🍎", "🍎🍎🍎", "⭐⭐"],
	},
	4: {
		statementValue: 3,
		values: [2, 3, 4],
		cards: ["🐟🐟", "🐟🐟🐟", "🐟🐟🐟🐟", "⭐⭐⭐"],
	},
	5: {
		statementValue: 3,
		values: [3, 5, 7],
		cards: ["●●●", "●●●●●", "●●●●●●●", "⭐⭐⭐⭐⭐"],
	},
	6: {
		statementValue: 7,
		values: [4, 7, 9],
		cards: ["2 + 2", "5 + 2", "6 + 3", "4 + 3"],
	},
	7: {
		statementValue: 8,
		values: [8, 12, 16],
		cards: ["13 − 5", "19 − 7", "18 − 2", "20 − 8"],
	},
	9: {
		statementValue: 36,
		values: [24, 36, 48],
		cards: ["6 × 4", "9 × 4", "6 × 8", "72 ÷ 2"],
	},
	10: {
		statementValue: 25,
		values: [25, 50, 75],
		cards: ["100 ÷ 4", "200 ÷ 4", "3 × 25", "150 ÷ 3"],
	},
};

export function getHomeQuestions(language: Language, age: number): Question[] {
	const example = examples[age];
	if (!example) return getDefaultQuestions(language);

	const text = copy[language];
	const { cards, values, statementValue } = example;
	const [low, target, high] = values;
	const cardValues = [low, target, high, target];
	return [
		{
			id: 1,
			type: "single-choice",
			title: text.count(cards[0]),
			options: [target, low, high].map((value) => ({
				id: String(value),
				label: String(value),
				isCorrect: value === low,
			})),
			explanation: `${cards[0]} → ${low}`,
		},
		{
			id: 2,
			type: "multiple-choice",
			title: text.choose(String(target)),
			options: cards.map((label, index) => ({
				id: label,
				label,
				isCorrect: cardValues[index] === target,
			})),
			explanation: `${cards[1]} → ${target} · ${cards[3]} → ${target}`,
		},
		{
			id: 3,
			type: "true-false",
			title: text.statement(cards[0], statementValue),
			answer: low === statementValue,
			explanation: `${cards[0]} → ${low}`,
		},
		{
			id: 4,
			type: "matching",
			title: text.match,
			pairs: values.map((value, index) => ({
				id: String(value),
				left: cards[index],
				right: String(value),
			})),
			explanation: values
				.map((value, index) => `${cards[index]} → ${value}`)
				.join(" · "),
		},
		{
			id: 5,
			type: "ordering",
			title: text.order,
			items: values.map((value) => ({
				id: String(value),
				label: String(value),
			})),
			explanation: values.join(" < "),
		},
		{
			id: 6,
			type: "sorting",
			title: text.sort,
			categories: [
				{ id: "below", label: text.below(target) },
				{ id: "rest", label: text.rest(target) },
			],
			items: cards.map((label, index) => ({
				id: label,
				label,
				categoryId: cardValues[index] < target ? "below" : "rest",
			})),
			explanation: `${cards[0]} → ${low} < ${target}`,
		},
		{
			id: 7,
			type: "text-input",
			title: text.input(cards[2]),
			inputMode: "numeric",
			answers: [String(high)],
			explanation: `${cards[2]} → ${high}`,
		},
		{
			id: 9,
			type: "odd-one-out",
			title: text.odd,
			options: [cards[1], cards[2], cards[3]].map((label) => ({
				id: label,
				label,
				isCorrect: label === cards[2],
			})),
			explanation: `${cards[1]} → ${target} · ${cards[2]} → ${high} · ${cards[3]} → ${target}`,
		},
	];
}
