import type { Question } from "@/components/questions/question-types";
import { DEFAULT_LANGUAGE, type Language } from "@/i18n/languages";

const quizCopy = {
	en: {
		titles: [
			"What is 268 + 157?",
			"Which expressions equal 24?",
			"The fractions 1/2 and 2/4 name the same amount.",
			"Match each number with its value rounded to the nearest hundred.",
			"Put the fractions in order from least to greatest.",
			"Sort the statements into true and false.",
			"A class has 6 boxes with 8 pencils in each. It gives away 13 pencils. How many are left?",
			"Which figure is a quadrilateral?",
			"Which expression gives a different result from the other three?",
		],
		explanations: [
			"425. Add 100, then 50, then 7: 268 → 368 → 418 → 425.",
			"6 × 4, 3 × 8, and 8 + 8 + 8 all equal 24. 5 × 4 equals 20.",
			"True. Two out of four equal parts cover the same amount as one out of two equal parts.",
			"331 rounds to 300, 572 to 600, and 849 to 800. Pick the closer hundred each time.",
			"1/8 < 3/8 < 5/8 < 7/8. The pieces are all eighths, so count how many pieces each fraction has.",
			"3 × 8 = 24 and 42 ÷ 7 = 6 are true. The other results are 5 × 6 = 30 and 32 ÷ 4 = 8.",
			"35 pencils. The six boxes hold 6 × 8 = 48 pencils. After giving away 13, 48 − 13 = 35 remain.",
			"The square is a quadrilateral because it has four straight sides.",
			"12 − 6 equals 6. The other three expressions all equal 8.",
		],
		all: "Choose all correct answers.",
		match: "Choose a number, then select its rounded value.",
		true: "True",
		false: "False",
		shapes: { circle: "Circle", triangle: "Triangle", square: "Square" },
	},
	ua: {
		titles: [
			"Скільки буде 268 + 157?",
			"Які вирази дорівнюють 24?",
			"Дроби 1/2 і 2/4 позначають однакову частину цілого.",
			"З’єднай кожне число з результатом округлення до найближчої сотні.",
			"Розташуй дроби від найменшого до найбільшого.",
			"Розподіли твердження на правильні й неправильні.",
			"У класі є 6 коробок по 8 олівців. Віддали 13 олівців. Скільки залишилося?",
			"Яка фігура є чотирикутником?",
			"Який вираз дає інший результат, ніж решта три?",
		],
		explanations: [
			"425. Додай 100, потім 50, а тоді 7: 268 → 368 → 418 → 425.",
			"6 × 4, 3 × 8 і 8 + 8 + 8 дорівнюють 24. А 5 × 4 дорівнює 20.",
			"Правильно. Дві з чотирьох рівних частин — це стільки ж, скільки одна з двох рівних частин.",
			"331 округлюємо до 300, 572 — до 600, а 849 — до 800. Щоразу обираємо ближчу сотню.",
			"1/8 < 3/8 < 5/8 < 7/8. Усі частини — восьмі, тому порівнюємо їхню кількість.",
			"3 × 8 = 24 і 42 ÷ 7 = 6 — правильні рівності. В інших прикладах 5 × 6 = 30, а 32 ÷ 4 = 8.",
			"35 олівців. У шести коробках 6 × 8 = 48 олівців. Віддали 13, тому залишилося 48 − 13 = 35.",
			"Квадрат — чотирикутник, бо має чотири прямі сторони.",
			"12 − 6 дорівнює 6. Решта три вирази дорівнюють 8.",
		],
		all: "Обери всі правильні відповіді.",
		match: "Обери число, а потім результат округлення.",
		true: "Правильно",
		false: "Неправильно",
		shapes: { circle: "Круг", triangle: "Трикутник", square: "Квадрат" },
	},
	ru: {
		titles: [
			"Сколько будет 268 + 157?",
			"Какие выражения равны 24?",
			"Дроби 1/2 и 2/4 обозначают одинаковую часть целого.",
			"Соедини каждое число с результатом округления до ближайшей сотни.",
			"Расположи дроби от наименьшей к наибольшей.",
			"Раздели утверждения на верные и неверные.",
			"В классе есть 6 коробок по 8 карандашей. Отдали 13 карандашей. Сколько осталось?",
			"Какая фигура является четырёхугольником?",
			"Какое выражение даёт другой результат по сравнению с остальными тремя?",
		],
		explanations: [
			"425. Прибавь 100, затем 50 и ещё 7: 268 → 368 → 418 → 425.",
			"6 × 4, 3 × 8 и 8 + 8 + 8 равны 24. А 5 × 4 равно 20.",
			"Верно. Две из четырёх равных частей — это столько же, сколько одна из двух равных частей.",
			"331 округляем до 300, 572 — до 600, а 849 — до 800. Каждый раз выбираем ближайшую сотню.",
			"1/8 < 3/8 < 5/8 < 7/8. Все доли — восьмые, поэтому сравниваем их количество.",
			"3 × 8 = 24 и 42 ÷ 7 = 6 — верные равенства. В остальных примерах 5 × 6 = 30, а 32 ÷ 4 = 8.",
			"35 карандашей. В шести коробках 6 × 8 = 48 карандашей. Отдали 13, поэтому осталось 48 − 13 = 35.",
			"Квадрат — четырёхугольник, потому что у него четыре прямые стороны.",
			"12 − 6 равно 6. Остальные три выражения равны 8.",
		],
		all: "Выбери все правильные ответы.",
		match: "Выбери число, а затем результат округления.",
		true: "Верно",
		false: "Неверно",
		shapes: { circle: "Круг", triangle: "Треугольник", square: "Квадрат" },
	},
};

function makeDefaultQuestions(language: Language): Question[] {
	const text = quizCopy[language];
	const questions: Question[] = [
		{
			id: 1,
			type: "single-choice",
			title: text.titles[0],
			options: ["415", "425", "435", "325"].map((label) => ({
				id: label,
				label,
				isCorrect: label === "425",
			})),
		},
		{
			id: 2,
			type: "multiple-choice",
			title: text.titles[1],
			description: text.all,
			options: [
				{ id: "multiply", label: "6 × 4", isCorrect: true },
				{ id: "multiply-again", label: "3 × 8", isCorrect: true },
				{ id: "add", label: "8 + 8 + 8", isCorrect: true },
				{ id: "other", label: "5 × 4", isCorrect: false },
			],
		},
		{ id: 3, type: "true-false", title: text.titles[2], answer: true },
		{
			id: 4,
			type: "matching",
			title: text.titles[3],
			description: text.match,
			pairs: [
				{ id: "331", left: "331", right: "300" },
				{ id: "572", left: "572", right: "600" },
				{ id: "849", left: "849", right: "800" },
			],
		},
		{
			id: 5,
			type: "ordering",
			title: text.titles[4],
			items: ["1/8", "3/8", "5/8", "7/8"].map((label) => ({
				id: label,
				label,
			})),
		},
		{
			id: 6,
			type: "sorting",
			title: text.titles[5],
			categories: [
				{ id: "true", label: text.true },
				{ id: "false", label: text.false },
			],
			items: [
				{ id: "product-24", label: "3 × 8 = 24", categoryId: "true" },
				{ id: "quotient-6", label: "42 ÷ 7 = 6", categoryId: "true" },
				{ id: "product-30", label: "5 × 6 = 35", categoryId: "false" },
				{ id: "quotient-8", label: "32 ÷ 4 = 6", categoryId: "false" },
			],
		},
		{
			id: 7,
			type: "text-input",
			title: text.titles[6],
			inputMode: "numeric",
			answers: ["35"],
		},
		{
			id: 8,
			type: "image-choice",
			title: text.titles[7],
			options: (["circle", "triangle", "square"] as const).map((id) => ({
				id,
				label: text.shapes[id],
				imageSrc: `/quiz/${id}.svg`,
				imageAlt: text.shapes[id],
				isCorrect: id === "square",
			})),
		},
		{
			id: 9,
			type: "odd-one-out",
			title: text.titles[8],
			options: [
				{ id: "multiply", label: "2 × 4", isCorrect: false },
				{ id: "add", label: "4 + 4", isCorrect: false },
				{ id: "divide", label: "56 ÷ 7", isCorrect: false },
				{ id: "subtract", label: "12 − 6", isCorrect: true },
			],
		},
	];
	return questions.map((question, index) => ({
		...question,
		explanation: text.explanations[index],
	}));
}

export const defaultQuestionsByLanguage: Record<Language, Question[]> = {
	en: makeDefaultQuestions("en"),
	ua: makeDefaultQuestions("ua"),
	ru: makeDefaultQuestions("ru"),
};

export const defaultQuestions = defaultQuestionsByLanguage[DEFAULT_LANGUAGE];

export function getDefaultQuestions(language: Language): Question[] {
	return defaultQuestionsByLanguage[language];
}
