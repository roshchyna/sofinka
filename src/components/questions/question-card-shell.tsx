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
	footerText: string;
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
	footerText,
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
	const feedbackId = useId();
	const describedBy = [question.description ? descriptionId : null, feedbackId]
		.filter(Boolean)
		.join(" ");

	return (
		<Card
			aria-describedby={describedBy}
			aria-labelledby={titleId}
			className={cn(
				"w-full max-w-2xl overflow-hidden",
				theme.card,
				lessonLayout && "rounded-2xl",
			)}
			role="group"
		>
			<CardHeader className={lessonLayout ? "gap-3" : theme.header}>
				{question.eyebrow && (
					<p className={cn("font-medium text-sm", theme.eyebrow)}>
						{question.eyebrow}
					</p>
				)}
				<CardTitle id={titleId} className={lessonLayout && "leading-tight"}>
					{question.title}
				</CardTitle>
				{lessonLayout?.narration}
				{question.description && (
					<CardDescription id={descriptionId}>
						{question.description}
					</CardDescription>
				)}
			</CardHeader>

			<CardContent>{children}</CardContent>

			<CardFooter
				className={
					lessonLayout
						? "flex-col items-stretch gap-4"
						: "flex-col items-stretch sm:flex-row sm:items-center sm:justify-between"
				}
			>
				<output
					aria-atomic="true"
					aria-live="polite"
					className="min-h-5 text-sm text-zinc-700 dark:text-zinc-200"
					id={feedbackId}
				>
					{footerText}
				</output>
				{lessonLayout?.help}
				{isSubmitted ? (
					allowRetry && (
						<Button
							aria-describedby={feedbackId}
							onClick={onReset}
							variant="surface"
						>
							{t("common.tryAgain")}
						</Button>
					)
				) : (
					<Button
						aria-describedby={feedbackId}
						className={lessonLayout && "sm:min-w-44 sm:self-end"}
						disabled={!canSubmit}
						onClick={onSubmit}
						size={lessonLayout ? "2xl" : undefined}
					>
						{t("common.check")}
					</Button>
				)}
			</CardFooter>
		</Card>
	);
}
