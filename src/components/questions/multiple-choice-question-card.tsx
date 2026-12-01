import { useTranslation } from "react-i18next";
import { AnswerOptionButton } from "@/components/questions/answer-option-button";
import { useMultipleAnswer } from "@/components/questions/answer-state";
import { QuestionCardShell } from "@/components/questions/question-card-shell";
import { questionThemes } from "@/components/questions/question-theme";
import type {
	MultipleChoiceQuestion,
	QuestionCardProps,
} from "@/components/questions/question-types";

export function MultipleChoiceQuestionCard({
	question,
	onAnswer,
	allowRetry,
	lessonLayout,
}: QuestionCardProps<MultipleChoiceQuestion>) {
	const { t } = useTranslation();
	const theme = questionThemes[question.type];
	const answer = useMultipleAnswer(question.options, {
		questionId: question.id,
		onAnswer,
	});

	return (
		<QuestionCardShell
			allowRetry={allowRetry}
			lessonLayout={lessonLayout}
			canSubmit={answer.canSubmit}
			footerText={
				answer.isSubmitted
					? answer.isCorrect
						? t("questionCard.multipleChoiceCorrect")
						: t("questionCard.multipleChoiceWrong")
					: t("questionCard.multipleChoiceIdle")
			}
			isSubmitted={answer.isSubmitted}
			onReset={answer.resetAnswer}
			onSubmit={answer.submitAnswer}
			question={question}
			theme={theme}
		>
			<fieldset className="grid gap-3 sm:grid-cols-2">
				<legend className="sr-only">{question.title}</legend>
				{question.options.map((option) => (
					<AnswerOptionButton
						className={lessonLayout && "min-h-14"}
						isCorrect={option.isCorrect}
						isSelected={answer.isSelected(option.id)}
						isSubmitted={answer.isSubmitted}
						key={option.id}
						mode="checkbox"
						onClick={() => answer.toggleOption(option.id)}
						theme={theme}
					>
						{option.label}
					</AnswerOptionButton>
				))}
			</fieldset>
		</QuestionCardShell>
	);
}
