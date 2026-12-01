import { CheckCircle2, Link2, XCircle } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useAnswerSubmission } from "@/components/questions/answer-state";
import { QuestionCardShell } from "@/components/questions/question-card-shell";
import { questionThemes } from "@/components/questions/question-theme";
import type {
	MatchingQuestion,
	QuestionCardProps,
} from "@/components/questions/question-types";
import { Button } from "@/ui/button";
import { cn } from "@/utils/twMerge";

export function MatchingQuestionCard({
	question,
	onAnswer,
	allowRetry,
	lessonLayout,
}: QuestionCardProps<MatchingQuestion>) {
	const { t } = useTranslation();
	const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
	const [matches, setMatches] = useState<Record<string, string>>({});

	const theme = questionThemes[question.type];
	const rightOptions = question.pairs.slice().reverse();
	const isComplete = question.pairs.every((pair) => matches[pair.id]);
	const isCorrect = question.pairs.every(
		(pair) => matches[pair.id] === pair.id,
	);
	const { isSubmitted, submitAnswer, resetSubmission } = useAnswerSubmission({
		questionId: question.id,
		onAnswer,
		canSubmit: isComplete,
		isCorrect,
		value: matches,
	});

	function chooseLeft(pairId: string) {
		if (isSubmitted) return;
		setSelectedLeftId(pairId);
	}

	function chooseRight(pairId: string) {
		if (isSubmitted || !selectedLeftId) return;

		setMatches((currentMatches) => {
			const nextMatches = Object.fromEntries(
				Object.entries(currentMatches).filter(([, value]) => value !== pairId),
			);

			return {
				...nextMatches,
				[selectedLeftId]: pairId,
			};
		});
		setSelectedLeftId(null);
	}

	function resetQuestion() {
		setSelectedLeftId(null);
		setMatches({});
		resetSubmission();
	}

	function getRightLabel(pairId: string) {
		return question.pairs.find((pair) => pair.id === pairId)?.right;
	}

	return (
		<QuestionCardShell
			allowRetry={allowRetry}
			lessonLayout={lessonLayout}
			canSubmit={isComplete}
			footerText={
				isSubmitted
					? isCorrect
						? t("questionCard.matchingCorrect")
						: t("questionCard.matchingWrong")
					: selectedLeftId
						? t("questionCard.matchingPickRight")
						: t("questionCard.matchingIdle")
			}
			isSubmitted={isSubmitted}
			onReset={resetQuestion}
			onSubmit={submitAnswer}
			question={question}
			theme={theme}
		>
			<div className="grid gap-4 sm:grid-cols-2">
				<fieldset className="grid gap-3">
					<legend className="font-medium text-sm text-zinc-700 dark:text-zinc-200">
						{t("questionCard.matchingLeftTitle")}
					</legend>
					{question.pairs.map((pair) => {
						const isSelected = selectedLeftId === pair.id;
						const matchedRightLabel = getRightLabel(matches[pair.id]);
						const showCorrect = isSubmitted && matches[pair.id] === pair.id;
						const showWrong =
							isSubmitted &&
							Boolean(matches[pair.id]) &&
							matches[pair.id] !== pair.id;

						return (
							<Button
								className={cn(
									"h-auto justify-start whitespace-normal px-4 py-4 text-left",
									lessonLayout && "min-h-14",
									isSelected && theme.selected,
									showCorrect &&
										"border-emerald-600 bg-emerald-50 text-emerald-950 hover:bg-emerald-50 dark:border-emerald-400 dark:bg-emerald-950 dark:text-emerald-50 dark:hover:bg-emerald-950",
									showWrong &&
										"border-red-600 bg-red-50 text-red-950 hover:bg-red-50 dark:border-red-400 dark:bg-red-950 dark:text-red-50 dark:hover:bg-red-950",
								)}
								key={pair.id}
								onClick={() => chooseLeft(pair.id)}
								aria-pressed={isSelected}
								size="xl"
								variant="outline"
							>
								<span className="flex flex-1 flex-col gap-1">
									<span>{pair.left}</span>
									{matchedRightLabel && (
										<span className="flex items-center gap-1 text-xs opacity-75">
											<Link2 className="size-3" />
											{matchedRightLabel}
										</span>
									)}
								</span>
								{showCorrect && (
									<>
										<span className="sr-only">
											{t("questionCard.optionCorrect")}
										</span>
										<CheckCircle2 className="text-emerald-600 dark:text-emerald-300" />
									</>
								)}
								{showWrong && (
									<>
										<span className="sr-only">
											{t("questionCard.optionIncorrect")}
										</span>
										<XCircle className="text-red-600 dark:text-red-300" />
									</>
								)}
							</Button>
						);
					})}
				</fieldset>

				<fieldset className="grid gap-3">
					<legend className="font-medium text-sm text-zinc-700 dark:text-zinc-200">
						{t("questionCard.matchingRightTitle")}
					</legend>
					{rightOptions.map((pair) => {
						const isMatched = Object.values(matches).includes(pair.id);

						return (
							<Button
								className={cn(
									"h-auto justify-start whitespace-normal px-4 py-4 text-left",
									lessonLayout && "min-h-14",
									isMatched &&
										"border-zinc-300 bg-white/70 text-zinc-500 dark:border-zinc-700 dark:bg-zinc-800/70 dark:text-zinc-400",
									selectedLeftId && !isMatched && theme.selected,
								)}
								disabled={!selectedLeftId || isSubmitted}
								key={pair.id}
								onClick={() => chooseRight(pair.id)}
								size="xl"
								variant="outline"
							>
								{pair.right}
							</Button>
						);
					})}
				</fieldset>
			</div>
		</QuestionCardShell>
	);
}
