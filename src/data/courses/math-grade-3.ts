import type { Language } from "@/i18n/languages";
import type { LearningLesson } from "@/lib/learning/types";

const copy = {
	en: {
		title: "Addition and subtraction within 1,000",
		description:
			"Start with tens and ones, then round numbers and solve problems with hundreds.",
		roundTitle: "Round to a ten or hundred",
		roundGoal:
			"Use place value to round whole numbers to the nearest ten or hundred.",
		round: (number: number, unit: number) =>
			`Round ${number} to the nearest ${unit === 10 ? "ten" : "hundred"}.`,
		roundHint: (lower: number, upper: number) =>
			`Find which is closer: ${lower} or ${upper}. If the distances are equal, round up.`,
		distance: (lower: number, upper: number) =>
			`Distances to the two multiples: ${lower} and ${upper}.`,
		addTitle: "Add within 1,000",
		addGoal: "Add hundreds, tens, and ones in parts.",
		subtractTitle: "Subtract within 1,000",
		subtractGoal: "Subtract hundreds, tens, and ones in parts.",
		checkTitle: "Check with the inverse operation",
		checkGoal:
			"Use addition to check subtraction, and subtraction to check addition.",
		storyTitle: "Two-step word problems",
		storyGoal:
			"Choose two operations and use the first result to solve the second step.",
		calculate: (expression: string) => `Work out ${expression}.`,
		inverse: (equation: string) =>
			`Find the missing number. Then check with the inverse operation: ${equation}`,
		addHint:
			"Split the second number into hundreds, tens, and ones. Add one part at a time.",
		subtractHint:
			"Split the second number into hundreds, tens, and ones. Subtract one part at a time.",
		checkHint: "Use the opposite operation to find the missing part.",
		storyHints: [
			"First combine both amounts. Then take away the amount that was used.",
			"First find how many are left. Then add the new items.",
			"First multiply to find the total in the groups. Then take away the items that were used.",
			"First subtract the items that were used. Then divide what is left equally.",
		],
		examples: [
			"346 is between 340 and 350. It is 6 away from 340 and 4 away from 350, so 350 is closer.",
			"Split 157 into 100, 50, and 7. Add the hundreds, then the tens, then the ones.",
			"Split 178 into 100, 70, and 8. Take away each part in turn.",
			"To check a sum, subtract an addend from the total. If the other addend is left, the check agrees.",
			"A class has 156 beads. It gets 87 more and uses 49. First find the new total, then subtract the beads used.",
		],
	},
	ua: {
		title: "Додавання й віднімання в межах 1 000",
		description:
			"Почнемо з десятків та одиниць, а потім округлятимемо числа й розв’язуватимемо задачі із сотнями.",
		roundTitle: "Округлення до десятків і сотень",
		roundGoal: "Округлюй числа до найближчого десятка або сотні.",
		round: (number: number, unit: number) =>
			`Округли ${number} до ${unit === 10 ? "найближчого десятка" : "найближчої сотні"}.`,
		roundHint: (lower: number, upper: number) =>
			`Яке число ближче: ${lower} чи ${upper}? Якщо відстані однакові, округлюй угору.`,
		distance: (lower: number, upper: number) =>
			`Відстані до двох круглих чисел: ${lower} і ${upper}.`,
		addTitle: "Додавання в межах 1 000",
		addGoal: "Додавай сотні, десятки й одиниці частинами.",
		subtractTitle: "Віднімання в межах 1 000",
		subtractGoal: "Віднімай сотні, десятки й одиниці частинами.",
		checkTitle: "Перевірка оберненою дією",
		checkGoal: "Перевіряй додавання відніманням, а віднімання — додаванням.",
		storyTitle: "Задачі на дві дії",
		storyGoal: "Обери дві дії та використай перший результат у другій дії.",
		calculate: (expression: string) => `Обчисли: ${expression}.`,
		inverse: (equation: string) =>
			`Знайди невідоме число. Потім перевір відповідь оберненою дією: ${equation}`,
		addHint:
			"Розклади друге число на сотні, десятки й одиниці. Додавай ці частини по черзі.",
		subtractHint:
			"Розклади друге число на сотні, десятки й одиниці. Віднімай ці частини по черзі.",
		checkHint: "Скористайся оберненою дією, щоб знайти невідоме число.",
		storyHints: [
			"Спочатку додай обидві кількості. Потім відніми те, що використали.",
			"Спочатку знайди, скільки залишилося. Потім додай нову кількість.",
			"Спочатку помнож, щоб знайти кількість у всіх групах. Потім відніми те, що використали.",
			"Спочатку відніми те, що використали. Потім поділи решту порівну.",
		],
		examples: [
			"Число 346 лежить між 340 і 350. До 340 відстань 6, а до 350 — 4. Отже, 350 ближче.",
			"Розклади 157 на 100, 50 і 7. Додай спочатку сотні, потім десятки й одиниці.",
			"Розклади 178 на 100, 70 і 8. Відніми кожну частину по черзі.",
			"Щоб перевірити суму, відніми від неї один доданок. Має залишитися другий доданок.",
			"У класі було 156 намистин. Принесли ще 87, а 49 використали. Спочатку знайди нову кількість, потім відніми використані намистини.",
		],
	},
	ru: {
		title: "Сложение и вычитание в пределах 1 000",
		description:
			"Начнём с десятков и единиц, затем будем округлять числа и решать задачи с сотнями.",
		roundTitle: "Округление до десятков и сотен",
		roundGoal: "Округляй числа до ближайшего десятка или сотни.",
		round: (number: number, unit: number) =>
			`Округли ${number} до ближайш${unit === 10 ? "его десятка" : "ей сотни"}.`,
		roundHint: (lower: number, upper: number) =>
			`Какое число ближе: ${lower} или ${upper}? Если расстояния равны, округляй вверх.`,
		distance: (lower: number, upper: number) =>
			`Расстояния до двух круглых чисел: ${lower} и ${upper}.`,
		addTitle: "Сложение в пределах 1 000",
		addGoal: "Прибавляй сотни, десятки и единицы по частям.",
		subtractTitle: "Вычитание в пределах 1 000",
		subtractGoal: "Вычитай сотни, десятки и единицы по частям.",
		checkTitle: "Проверка обратным действием",
		checkGoal: "Проверяй сложение вычитанием, а вычитание — сложением.",
		storyTitle: "Задачи в два действия",
		storyGoal:
			"Выбери два действия и используй первый результат во втором действии.",
		calculate: (expression: string) => `Вычисли: ${expression}.`,
		inverse: (equation: string) =>
			`Найди неизвестное число. Затем проверь ответ обратным действием: ${equation}`,
		addHint:
			"Разложи второе число на сотни, десятки и единицы. Прибавляй эти части по очереди.",
		subtractHint:
			"Разложи второе число на сотни, десятки и единицы. Вычитай эти части по очереди.",
		checkHint: "Используй обратное действие, чтобы найти неизвестное число.",
		storyHints: [
			"Сначала сложи оба количества. Затем вычти то, что использовали.",
			"Сначала найди, сколько осталось. Затем прибавь новое количество.",
			"Сначала умножь, чтобы найти количество во всех группах. Затем вычти то, что использовали.",
			"Сначала вычти то, что использовали. Затем раздели остаток поровну.",
		],
		examples: [
			"Число 346 находится между 340 и 350. До 340 расстояние 6, а до 350 — 4. Значит, 350 ближе.",
			"Разложи 157 на 100, 50 и 7. Сначала прибавь сотни, затем десятки и единицы.",
			"Разложи 178 на 100, 70 и 8. Вычти каждую часть по очереди.",
			"Чтобы проверить сумму, вычти из неё одно слагаемое. Должно остаться второе слагаемое.",
			"В классе было 156 бусин. Принесли ещё 87, а 49 использовали. Сначала найди новое количество, затем вычти использованные бусины.",
		],
	},
};

type Problem = {
	title: string;
	hint: string;
	explanation: string;
	answer: number;
};

type Text = (typeof copy)[Language];

const stories = [
	{
		en: "The library had 248 books. It received 125 more and lent out 96. How many books are there now?",
		ua: "У бібліотеці було 248 книжок. Привезли ще 125, а 96 видали читачам. Скільки книжок тепер у бібліотеці?",
		ru: "В библиотеке было 248 книг. Привезли ещё 125, а 96 выдали читателям. Сколько книг теперь в библиотеке?",
	},
	{
		en: "A school had 410 sheets of paper. It used 168, then opened a pack of 75. How many sheets are available now?",
		ua: "У школі було 410 аркушів. Використали 168, а потім відкрили пачку із 75 аркушів. Скільки аркушів тепер є?",
		ru: "В школе было 410 листов. Использовали 168, а затем открыли пачку из 75 листов. Сколько листов теперь есть?",
	},
	{
		en: "There are 7 boxes with 8 markers in each. Twelve markers dry out. How many still work?",
		ua: "Є 7 коробок по 8 фломастерів. Дванадцять фломастерів висохли. Скільки ще пишуть?",
		ru: "Есть 7 коробок по 8 фломастеров. Двенадцать фломастеров высохли. Сколько ещё пишут?",
	},
	{
		en: "There are 54 stickers. Six are used, and the rest are shared equally among 8 children. How many does each child get?",
		ua: "Є 54 наліпки. Шість використали, а решту поділили порівну між 8 дітьми. Скільки наліпок отримала кожна дитина?",
		ru: "Есть 54 наклейки. Шесть использовали, а остальные разделили поровну между 8 детьми. Сколько наклеек получил каждый ребёнок?",
	},
	{
		en: "A fair sold 286 tickets on Friday and 347 on Saturday. Fifty-eight of those tickets were refunded. How many were kept?",
		ua: "На ярмарок продали 286 квитків у п’ятницю й 347 у суботу. З них 58 повернули. Скільки квитків залишилося в покупців?",
		ru: "На ярмарку продали 286 билетов в пятницу и 347 в субботу. Из них 58 вернули. Сколько билетов осталось у покупателей?",
	},
	{
		en: "An art club starts with 320 beads. It uses 146 and receives 89 more. How many beads does it have now?",
		ua: "У гуртку було 320 намистин. Використали 146 й отримали ще 89. Скільки намистин тепер?",
		ru: "В кружке было 320 бусин. Использовали 146 и получили ещё 89. Сколько бусин теперь?",
	},
];

function roundProblem(text: Text, number: number, unit: number): Problem {
	const lower = Math.floor(number / unit) * unit;
	const upper = lower + unit;
	const down = number - lower;
	const up = upper - number;
	const answer = down < up ? lower : upper;
	return {
		title: text.round(number, unit),
		hint: text.roundHint(lower, upper),
		explanation: `${number} − ${lower} = ${down}. ${upper} − ${number} = ${up}. ${text.distance(down, up)} ${number} ≈ ${answer}.`,
		answer,
	};
}

function arithmetic(
	text: Text,
	left: number,
	right: number,
	subtract: boolean,
): Problem {
	const sign = subtract ? "−" : "+";
	const parts = [
		Math.floor(right / 100) * 100,
		Math.floor((right % 100) / 10) * 10,
		right % 10,
	].filter(Boolean);
	let answer = left;
	const steps = parts.map((part) => {
		const previous = answer;
		answer += subtract ? -part : part;
		return `${previous} ${sign} ${part} = ${answer}.`;
	});
	return {
		title: text.calculate(`${left} ${sign} ${right}`),
		hint: subtract ? text.subtractHint : text.addHint,
		explanation: `${right} = ${parts.join(" + ")}. ${steps.join(" ")}`,
		answer,
	};
}

function inverseProblem(
	text: Text,
	left: number,
	right: number,
	subtract: boolean,
): Problem {
	const result = subtract ? left - right : left + right;
	const original = `${subtract ? "−" : "+"} ${right} = ${result}`;
	const inverse = `${result} ${subtract ? "+" : "−"} ${right} = ${left}`;
	return {
		title: text.inverse(`? ${original}`),
		hint: text.checkHint,
		explanation: `${inverse}. ${left} ${original}.`,
		answer: left,
	};
}

export function upgradeMathLessons(
	language: Language,
	lessons: readonly LearningLesson[],
) {
	const text = copy[language];
	const storyCalculations = [
		["n = (248 + 125) − 96. 248 + 125 = 373. 373 − 96 = 277.", 277],
		["n = (410 − 168) + 75. 410 − 168 = 242. 242 + 75 = 317.", 317],
		["n = (7 × 8) − 12. 7 × 8 = 56. 56 − 12 = 44.", 44],
		["n = (54 − 6) ÷ 8. 54 − 6 = 48. 48 ÷ 8 = 6.", 6],
		["n = (286 + 347) − 58. 286 + 347 = 633. 633 − 58 = 575.", 575],
		["n = (320 − 146) + 89. 320 − 146 = 174. 174 + 89 = 263.", 263],
	] as const;
	const content = [
		{
			title: text.roundTitle,
			goal: text.roundGoal,
			steps: ["346 − 340 = 6", "350 − 346 = 4", "346 ≈ 350"],
			problems: [
				[274, 10],
				[615, 10],
				[987, 10],
				[342, 100],
				[650, 100],
				[951, 100],
			].map(([number, unit]) => roundProblem(text, number, unit)),
		},
		{
			title: text.addTitle,
			goal: text.addGoal,
			steps: [
				"157 = 100 + 50 + 7",
				"268 + 100 = 368",
				"368 + 50 = 418",
				"418 + 7 = 425",
				"268 + 157 = 425",
			],
			problems: [
				[146, 78],
				[284, 137],
				[358, 246],
				[492, 185],
				[568, 327],
				[475, 525],
			].map(([left, right]) => arithmetic(text, left, right, false)),
		},
		{
			title: text.subtractTitle,
			goal: text.subtractGoal,
			steps: [
				"178 = 100 + 70 + 8",
				"524 − 100 = 424",
				"424 − 70 = 354",
				"354 − 8 = 346",
				"524 − 178 = 346",
			],
			problems: [
				[205, 38],
				[314, 126],
				[462, 183],
				[601, 247],
				[703, 458],
				[1000, 376],
			].map(([left, right]) => arithmetic(text, left, right, true)),
		},
		{
			title: text.checkTitle,
			goal: text.checkGoal,
			steps: ["268 + 157 = 425", "425 − 157 = 268", "425 − 268 = 157"],
			problems: [
				[184, 57],
				[413, 126],
				[237, 185],
				[654, 278],
				[468, 295],
				[1000, 467],
			].map(([left, right], index) =>
				inverseProblem(text, left, right, index % 2 === 1),
			),
		},
		{
			title: text.storyTitle,
			goal: text.storyGoal,
			steps: [
				"n = (156 + 87) − 49",
				"156 + 87 = 243",
				"243 − 49 = 194",
				"n = 194",
			],
			problems: stories.map((story, index) => ({
				title: story[language],
				hint: text.storyHints[[0, 1, 2, 3, 0, 1][index]],
				explanation: storyCalculations[index][0],
				answer: storyCalculations[index][1],
			})),
		},
	];

	return lessons.map((previous, lessonIndex): LearningLesson => {
		const { title, goal, steps, problems } = content[lessonIndex];
		const exercises = previous.exercises.map((exercise, index) => ({
			...exercise,
			id: `${previous.id}/grade-3-exercise-${index + 1}`,
			hint: problems[index].hint,
			explanation: problems[index].explanation,
			question: {
				description: exercise.question.description,
				id: 151 + lessonIndex * 6 + index,
				type: "text-input" as const,
				inputMode: "numeric" as const,
				title: problems[index].title,
				answers: [String(problems[index].answer)],
			},
		}));
		return {
			...previous,
			title,
			goal,
			version: 2,
			example: {
				id: previous.example.id,
				steps,
				explanation: text.examples[lessonIndex],
			},
			exercises,
			reviewExercises: exercises.slice(-3),
		};
	});
}

export function getGrade3MathCopy(language: Language) {
	const { title, description } = copy[language];
	return { title, description };
}
