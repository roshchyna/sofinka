import type { Language } from "@/i18n/languages";
import type { LearningLesson } from "@/lib/learning/types";

type Localized = Record<Language, string>;
type Calculation = readonly [left: number, right: number];

const stories = [
	{
		en: "There are 28 books on a shelf. Mia adds 7 more. How many books are there now?",
		ua: "На полиці 28 книжок. Мія поставила ще 7. Скільки книжок тепер на полиці?",
		ru: "На полке 28 книг. Мия поставила ещё 7. Сколько книг теперь на полке?",
	},
	{
		en: "Leo has 43 stickers and gives away 8. How many stickers does he have left?",
		ua: "У Лео 43 наліпки. Він віддав 8. Скільки наліпок у нього залишилося?",
		ru: "У Лео 43 наклейки. Он отдал 8. Сколько наклеек у него осталось?",
	},
	{
		en: "One box has 36 crayons. Another has 9. How many crayons are in both boxes?",
		ua: "В одній коробці 36 олівців, а в іншій — 9. Скільки олівців у двох коробках разом?",
		ru: "В одной коробке 36 карандашей, а в другой — 9. Сколько карандашей в двух коробках вместе?",
	},
	{
		en: "There are 52 apples in a basket. Nine are taken out. How many are left?",
		ua: "У кошику 52 яблука. З нього взяли 9. Скільки яблук залишилося?",
		ru: "В корзине 52 яблока. Из неё взяли 9. Сколько яблок осталось?",
	},
	{
		en: "Ola collected 47 shells on Monday and 6 more on Tuesday. How many did she collect in all?",
		ua: "У понеділок Оля зібрала 47 мушель, а у вівторок — ще 6. Скільки мушель вона зібрала разом?",
		ru: "В понедельник Оля собрала 47 ракушек, а во вторник — ещё 6. Сколько ракушек она собрала всего?",
	},
	{
		en: "A jar holds 61 beads. Sam uses 7 beads for a bracelet. How many beads are still in the jar?",
		ua: "У банці 61 намистина. Сем узяв 7 намистин для браслета. Скільки намистин залишилося в банці?",
		ru: "В банке 61 бусина. Сэм взял 7 бусин для браслета. Сколько бусин осталось в банке?",
	},
] satisfies readonly Localized[];

const copy = {
	en: {
		enter: "Enter a number.",
		gap: (from: number, to: number) =>
			`How many more to get from ${from} to ${to}?`,
		gapHint: (n: number) => `Start at ${n} and count up to the next ten.`,
		calculate: (expression: string) => `Work out ${expression}.`,
		addHint: (ten: number) =>
			`Add just enough to reach ${ten} first, then add the rest.`,
		subtractHint: (ten: number) =>
			`Subtract just enough to reach ${ten} first, then subtract the rest.`,
		check: (equation: string, inverse: string) =>
			`${equation}. Complete the check: ${inverse}`,
		checkHint: (subtract: boolean) =>
			subtract
				? "Add back the number that was taken away."
				: "Subtract one part from the total to get the other part.",
		storyHint: (subtract: boolean) =>
			subtract
				? "The number gets smaller. What do you need to take away?"
				: "Put the two amounts together. Which operation does that?",
		examples: [
			"Start at 27. Count three steps to reach the next ten, 30. The difference is 3.",
			"Split 7 into 2 and 5. Add 2 to reach 30, then add the remaining 5.",
			"Split 7 into 2 and 5. Take away 2 to reach 40, then take away the remaining 5.",
			"Check the sum by subtracting one part from the total. If the other part is left, the sum is right. To check subtraction, add back what you took away.",
			"There are 39 books in a basket. You put in 5 more. The number gets bigger, so add. Add 1 to reach 40, then add the remaining 4.",
		],
	},
	ua: {
		enter: "Введи число.",
		gap: (from: number, to: number) =>
			`Скільки треба додати до ${from}, щоб отримати ${to}?`,
		gapHint: (n: number) =>
			`Почни з числа ${n} і порахуй кроки до наступного десятка.`,
		calculate: (expression: string) => `Обчисли: ${expression}.`,
		addHint: (ten: number) =>
			`Спочатку додай стільки, щоб отримати ${ten}. Потім додай решту.`,
		subtractHint: (ten: number) =>
			`Спочатку відніми стільки, щоб отримати ${ten}. Потім відніми решту.`,
		check: (equation: string, inverse: string) =>
			`${equation}. Доповни перевірку: ${inverse}`,
		checkHint: (subtract: boolean) =>
			subtract
				? "Додай назад число, яке відняли."
				: "Відніми від суми один доданок, щоб отримати інший.",
		storyHint: (subtract: boolean) =>
			subtract
				? "Кількість зменшується. Скільки треба відняти?"
				: "Об’єднай дві кількості. Яка дія допоможе?",
		examples: [
			"Почни з числа 27. До наступного десятка, 30, потрібно три кроки. Отже, різниця дорівнює 3.",
			"Розклади 7 на 2 і 5. Додай 2, щоб отримати 30. Потім додай решту 5.",
			"Розклади 7 на 2 і 5. Відніми 2, щоб отримати 40. Потім відніми решту 5.",
			"Щоб перевірити суму, відніми від неї один доданок. Якщо залишився інший доданок, сума правильна. Щоб перевірити віднімання, додай назад те, що відняли.",
			"У кошику 39 книжок. Ти кладеш ще 5. Книжок стає більше, тому додаємо. Додай 1, щоб отримати 40, а потім додай решту 4.",
		],
	},
	ru: {
		enter: "Введи число.",
		gap: (from: number, to: number) =>
			`Сколько нужно прибавить к ${from}, чтобы получить ${to}?`,
		gapHint: (n: number) =>
			`Начни с числа ${n} и посчитай шаги до следующего десятка.`,
		calculate: (expression: string) => `Вычисли: ${expression}.`,
		addHint: (ten: number) =>
			`Сначала прибавь столько, чтобы получить ${ten}. Затем прибавь остаток.`,
		subtractHint: (ten: number) =>
			`Сначала вычти столько, чтобы получить ${ten}. Затем вычти остаток.`,
		check: (equation: string, inverse: string) =>
			`${equation}. Дополни проверку: ${inverse}`,
		checkHint: (subtract: boolean) =>
			subtract
				? "Прибавь обратно число, которое вычли."
				: "Вычти из суммы одно слагаемое, чтобы получить другое.",
		storyHint: (subtract: boolean) =>
			subtract
				? "Количество уменьшается. Сколько нужно вычесть?"
				: "Объедини два количества. Какое действие поможет?",
		examples: [
			"Начни с числа 27. До следующего десятка, 30, нужно три шага. Значит, разница равна 3.",
			"Разложи 7 на 2 и 5. Прибавь 2, чтобы получить 30. Затем прибавь оставшиеся 5.",
			"Разложи 7 на 2 и 5. Вычти 2, чтобы получить 40. Затем вычти оставшиеся 5.",
			"Чтобы проверить сумму, вычти из неё одно слагаемое. Если осталось другое слагаемое, сумма верна. Чтобы проверить вычитание, прибавь обратно то, что вычли.",
			"В корзине 39 книг. Ты кладёшь ещё 5. Книг становится больше, поэтому складываем. Прибавь 1, чтобы получить 40, а затем оставшиеся 4.",
		],
	},
};

const lessonContent = [
	{
		id: "reach-the-next-ten",
		numbers: [18, 24, 37, 46, 69, 94],
		steps: ["27 + 1 = 28", "28 + 1 = 29", "29 + 1 = 30", "27 + 3 = 30"],
	},
	{
		id: "add-across-a-ten",
		numbers: [
			[17, 6],
			[26, 8],
			[38, 5],
			[49, 7],
			[56, 9],
			[74, 8],
		],
		steps: ["7 = 2 + 5", "28 + 2 = 30", "30 + 5 = 35", "28 + 7 = 35"],
	},
	{
		id: "subtract-across-a-ten",
		numbers: [
			[23, 5],
			[34, 6],
			[41, 8],
			[52, 7],
			[65, 9],
			[83, 6],
		],
		steps: ["7 = 2 + 5", "42 − 2 = 40", "40 − 5 = 35", "42 − 7 = 35"],
	},
	{
		id: "check-your-answer",
		numbers: [
			[24, 8],
			[41, 6],
			[37, 7],
			[54, 9],
			[68, 5],
			[72, 6],
		],
		steps: [
			"46 + 7 = 53",
			"53 − 7 = 46",
			"53 − 46 = 7",
			"53 − 7 = 46 → 46 + 7 = 53",
		],
	},
	{
		id: "number-stories",
		numbers: [
			[28, 7],
			[43, 8],
			[36, 9],
			[52, 9],
			[47, 6],
			[61, 7],
		],
		steps: ["5 = 1 + 4", "39 + 1 = 40", "40 + 4 = 44", "39 + 5 = 44"],
	},
] as const;

export const MATH_FOLLOW_UP_IDS = lessonContent.map(({ id }) => id);

function bridge(left: number, right: number, subtract: boolean) {
	const first = subtract ? left % 10 : 10 - (left % 10);
	const sign = subtract ? "−" : "+";
	const ten = subtract ? left - first : left + first;
	const rest = right - first;
	const answer = subtract ? left - right : left + right;
	return {
		answer,
		ten,
		expression: `${left} ${sign} ${right}`,
		explanation: `${right} = ${first} + ${rest}. ${left} ${sign} ${first} = ${ten}. ${ten} ${sign} ${rest} = ${answer}.`,
	};
}

function buildExercise(
	kind: (typeof lessonContent)[number]["id"],
	input: number | Calculation,
	index: number,
	language: Language,
) {
	const text = copy[language];
	if (typeof input === "number") {
		const ten = (Math.floor(input / 10) + 1) * 10;
		const answer = ten - input;
		return {
			title: text.gap(input, ten),
			hint: text.gapHint(input),
			explanation: `${input} + ${answer} = ${ten}.`,
			answer,
		};
	}
	const [left, right] = input;
	const subtract =
		kind === "subtract-across-a-ten" ||
		((kind === "check-your-answer" || kind === "number-stories") &&
			index % 2 === 1);
	const calculation = bridge(left, right, subtract);
	if (kind === "check-your-answer") {
		const equation = `${calculation.expression} = ${calculation.answer}`;
		const inverse = subtract
			? `${calculation.answer} + ${right}`
			: `${calculation.answer} − ${right}`;
		return {
			title: text.check(equation, `${inverse} = ?`),
			hint: text.checkHint(subtract),
			explanation: `${equation} ↔ ${inverse} = ${left}.`,
			answer: left,
		};
	}
	return {
		title:
			kind === "number-stories"
				? stories[index][language]
				: text.calculate(calculation.expression),
		hint:
			kind === "number-stories"
				? text.storyHint(subtract)
				: subtract
					? text.subtractHint(calculation.ten)
					: text.addHint(calculation.ten),
		explanation: `${calculation.explanation} ${calculation.expression} = ${calculation.answer}.`,
		answer: calculation.answer,
	};
}

export function getMathFollowUps(
	language: Language,
	outlines: readonly { id: string; title: string; goal: string }[],
): LearningLesson[] {
	return lessonContent.map((content, lessonIndex) => {
		const { id } = content;
		const { title, goal } = outlines[lessonIndex + 1];
		const exercises = content.numbers.map((input, index) => {
			const { title, hint, explanation, answer } = buildExercise(
				content.id,
				input,
				index,
				language,
			);
			return {
				id: `${id}/exercise-${index + 1}`,
				lessonId: id,
				skillId: id,
				question: {
					id: 110 + lessonIndex * 6 + index,
					type: "text-input" as const,
					title,
					inputMode: "numeric" as const,
					description: copy[language].enter,
					answers: [String(answer)],
				},
				hint,
				explanation,
			};
		});
		return {
			id,
			version: 1,
			skillId: id,
			title,
			goal,
			example: {
				id: `${id}/example`,
				steps: content.steps,
				explanation: copy[language].examples[lessonIndex],
			},
			exercises,
			reviewExercises: exercises.slice(-3),
		};
	});
}
