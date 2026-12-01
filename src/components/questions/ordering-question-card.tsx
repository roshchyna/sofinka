import { ArrowDown, ArrowUp, CheckCircle2, XCircle } from "lucide-react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useAnswerSubmission } from "@/components/questions/answer-state";
import { QuestionCardShell } from "@/components/questions/question-card-shell";
import { questionThemes } from "@/components/questions/question-theme";
import type {
	OrderingQuestion,
	QuestionCardProps,
} from "@/components/questions/question-types";
import { Button } from "@/ui/button";
import { cn } from "@/utils/twMerge";

export function OrderingQuestionCard({
	question,
	onAnswer,
	allowRetry,
	lessonLayout,
}: QuestionCardProps<OrderingQuestion>) {
	const { t } = useTranslation();
	const initialItems = useMemo(
		() => question.items.slice().reverse(),
		[question],
	);
	const [items, setItems] = useState(initialItems);

	const theme = questionThemes[question.type];
	const isCorrect = items.every(
		(item, index) => item.id === question.items[index]?.id,
	);
	const { isSubmitted, submitAnswer, resetSubmission } = useAnswerSubmission({
		questionId: question.id,
		onAnswer,
		canSubmit: true,
		isCorrect,
		value: items.map((item) => item.id),
	});

	function moveItem(fromIndex: number, direction: -1 | 1) {
		if (isSubmitted) return;

		const toIndex = fromIndex + direction;
		if (toIndex < 0 || toIndex >= items.length) return;

		setItems((currentItems) => {
			const nextItems = [...currentItems];
			const movingItem = nextItems[fromIndex];
			const targetItem = nextItems[toIndex];

			if (!movingItem || !targetItem) {
				return currentItems;
			}

			nextItems[fromIndex] = targetItem;
			nextItems[toIndex] = movingItem;
			return nextItems;
		});
	}

	function resetQuestion() {
		setItems(initialItems);
		resetSubmission();
	}

	return (
		<QuestionCardShell
			allowRetry={allowRetry}
			lessonLayout={lessonLayout}
			canSubmit={true}
			footerText={
				isSubmitted
					? isCorrect
						? t("questionCard.orderingCorrect")
						: t("questionCard.orderingWrong")
					: t("questionCard.orderingIdle")
			}
			isSubmitted={isSubmitted}
			onReset={resetQuestion}
			onSubmit={submitAnswer}
			question={question}
			theme={theme}
		>
			<ol className="grid gap-3">
				{items.map((item, index) => {
					const isItemCorrect = item.id === question.items[index]?.id;

					return (
						<li
							className={cn(
								"flex items-center gap-3 rounded-md border border-zinc-200 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900",
								isSubmitted &&
									isItemCorrect &&
									"border-emerald-600 bg-emerald-50 text-emerald-950 dark:border-emerald-400 dark:bg-emerald-950 dark:text-emerald-50",
								isSubmitted &&
									!isItemCorrect &&
									"border-red-600 bg-red-50 text-red-950 dark:border-red-400 dark:bg-red-950 dark:text-red-50",
							)}
							key={item.id}
						>
							<span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-zinc-950 font-semibold text-white text-xs dark:bg-zinc-50 dark:text-zinc-950">
								{index + 1}
							</span>
							<span className="flex-1 font-medium">{item.label}</span>
							{isSubmitted &&
								(isItemCorrect ? (
									<>
										<span className="sr-only">
											{t("questionCard.optionCorrect")}
										</span>
										<CheckCircle2 className="text-emerald-600 dark:text-emerald-300" />
									</>
								) : (
									<>
										<span className="sr-only">
											{t("questionCard.optionIncorrect")}
										</span>
										<XCircle className="text-red-600 dark:text-red-300" />
									</>
								))}
							{!isSubmitted && (
								<div className="flex items-center gap-1">
									<Button
										aria-label={t("questionCard.moveItemUp", {
											item: item.label,
										})}
										disabled={index === 0}
										onClick={() => moveItem(index, -1)}
										size="icon"
										variant="ghost"
									>
										<ArrowUp />
									</Button>
									<Button
										aria-label={t("questionCard.moveItemDown", {
											item: item.label,
										})}
										disabled={index === items.length - 1}
										onClick={() => moveItem(index, 1)}
										size="icon"
										variant="ghost"
									>
										<ArrowDown />
									</Button>
								</div>
							)}
						</li>
					);
				})}
			</ol>
		</QuestionCardShell>
	);
}
