import { type ReactNode, useId } from "react";
import { useTranslation } from "react-i18next";
import type { QuestionTheme } from "@/components/questions/question-theme";
import type {
	QuestionBase,
	QuestionCardProps,
} from "@/components/questions/question-types";
import { Button } from "@/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/ui/card";
import { cn } from "@/utils/twMerge";

interface QuestionCardShellProps {
	allowRetry?: boolean;
	canSubmit: boolean;
	children: ReactNode;
	isSubmitted: boolean;
	lessonLayout?: QuestionCardProps["lessonLayout"];
	onReset: () => void;
	onSubmit: () => void;
	question: QuestionBase;
	theme: QuestionTheme;
}

export function QuestionCardShell({
	allowRetry = true,
	canSubmit,
	children,
	isSubmitted,
	lessonLayout,
	onReset,
	onSubmit,
	question,
	theme,
}: QuestionCardShellProps) {
	const { t } = useTranslation();
	const titleId = useId();
	const descriptionId = useId();

	return (
		<Card
			aria-describedby={question.description ? descriptionId : undefined}
			aria-labelledby={titleId}
			className={cn("w-full max-w-2xl overflow-hidden", theme.card)}
			role="group"
		>
			<CardHeader className={theme.header}>
				{question.eyebrow && (
					<p className={cn("font-medium text-sm", theme.eyebrow)}>
						{question.eyebrow}
					</p>
				)}
				<CardTitle id={titleId}>{question.title}</CardTitle>
				{question.description && (
					<CardDescription id={descriptionId}>
						{question.description}
					</CardDescription>
				)}
			</CardHeader>

			<CardContent>{children}</CardContent>

			{!lessonLayout && question.explanation && (
				<div aria-live="polite">
					{isSubmitted && (
						<CardContent className="grid gap-1">
							<p className="font-semibold text-sm">
								{t("questionCard.explanation")}
							</p>
							<p className="break-words leading-relaxed">
								{question.explanation}
							</p>
						</CardContent>
					)}
				</div>
			)}

			<CardFooter
				className={
					lessonLayout
						? "flex-col items-stretch"
						: "flex-col items-stretch sm:flex-row sm:items-center sm:justify-between"
				}
			>
				{lessonLayout?.help}
				{isSubmitted ? (
					allowRetry && (
						<Button onClick={onReset} variant="surface">
							{t("common.tryAgain")}
						</Button>
					)
				) : (
					<div
						className={cn(
							"flex",
							lessonLayout?.narration && "items-center justify-between gap-3",
						)}
					>
						<Button
							className={
								lessonLayout?.narration ? "shrink-0" : "w-full sm:w-auto"
							}
							disabled={!canSubmit}
							onClick={onSubmit}
						>
							{t("common.check")}
						</Button>
						{lessonLayout?.narration}
					</div>
				)}
			</CardFooter>
		</Card>
	);
}
