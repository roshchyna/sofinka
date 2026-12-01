import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
	Languages,
	Menu,
	MessageCircle,
	Moon,
	Sparkles,
	Sun,
	UserCheck,
} from "lucide-react";
import { type PropsWithChildren, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { ApplicationBackground } from "@/common/application-background";
import { FluidCursor } from "@/components/fluid-cursor";
import MuzaAssistant from "@/components/muza-assistant";
import { MuzaAssistantProvider } from "@/components/muza-assistant/context";
import { getMuzaCopy } from "@/components/muza-assistant/copy";
import { learningCopy } from "@/data/courses/learning-copy";
import { MATH_COURSE_ID } from "@/data/courses/math-to-100";
import { type Language, languageOptions, toLanguage } from "@/i18n/languages";
import {
	CHILD_AGE_CHANGED_EVENT,
	childAgeOptions,
	getChildAge,
	saveChildAge,
} from "@/lib/child-age-storage";
import { saveLanguage } from "@/lib/language-storage";
import { getLocalizedPath } from "@/lib/localized-path";
import { setTheme, updateTheme } from "@/lib/theme";
import { Button } from "@/ui/button";
import {
	Dialog,
	DialogDescription,
	DialogSideContent,
	DialogTitle,
	DialogTrigger,
} from "@/ui/dialog";
import { Select } from "@/ui/select";

const FLUID_EFFECT_STORAGE_KEY = "fluid-effect-enabled";

const navigationItems = [
	{ to: "/$language/learn", label: "nav.learn" },
	{ to: "/$language", label: "nav.quiz" },
	{ to: "/$language/constructor", label: "nav.constructor" },
] as const;

export default function ApplicationShell({ children }: PropsWithChildren) {
	const navigate = useNavigate();
	const pathname = useRouterState({
		select: (state) => state.location.pathname,
	});
	const language = getLanguageFromPathname(pathname);
	const pathSegments = pathname.split("/").filter(Boolean);
	const isLearningPage = pathSegments[1] === "learn";
	const isLearningLesson = isLearningPage && pathSegments.length === 4;
	const childAgeOverride = isLearningPage ? 8 : undefined;
	const { i18n, t } = useTranslation();
	const [childAge, setChildAge] = useState(7);
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
	const [isFluidEffectEnabled, setIsFluidEffectEnabled] = useState(false);
	const isTransitioning = useRouterState({
		select: (state) => state.isLoading,
	});
	const muzaCopy = getMuzaCopy(language);

	useEffect(() => {
		const syncChildAge = () => setChildAge(getChildAge());

		syncChildAge();
		setIsFluidEffectEnabled(
			window.localStorage.getItem(FLUID_EFFECT_STORAGE_KEY) !== "false",
		);
		window.addEventListener(CHILD_AGE_CHANGED_EVENT, syncChildAge);
		window.addEventListener("storage", syncChildAge);

		return () => {
			window.removeEventListener(CHILD_AGE_CHANGED_EVENT, syncChildAge);
			window.removeEventListener("storage", syncChildAge);
		};
	}, []);

	useEffect(() => {
		document.documentElement.lang = language;
		saveLanguage(language);
		if (toLanguage(i18n.resolvedLanguage ?? i18n.language) !== language) {
			void i18n.changeLanguage(language);
		}
	}, [i18n, language]);

	useEffect(() => {
		const syncTheme = () => {
			updateTheme();
		};
		const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

		syncTheme();
		window.addEventListener("storage", syncTheme);
		systemTheme.addEventListener("change", syncTheme);

		return () => {
			window.removeEventListener("storage", syncTheme);
			systemTheme.removeEventListener("change", syncTheme);
		};
	}, []);

	function toggleTheme() {
		const nextTheme = document.documentElement.classList.contains("dark")
			? "light"
			: "dark";
		setTheme(nextTheme);
	}

	function toggleFluidEffect() {
		setIsFluidEffectEnabled((enabled) => {
			window.localStorage.setItem(FLUID_EFFECT_STORAGE_KEY, String(!enabled));
			return !enabled;
		});
	}

	function changeChildAge(age: number) {
		setChildAge(age);
		saveChildAge(age);
	}

	function changeLanguage(nextLanguage: Language) {
		saveLanguage(nextLanguage);
		document.documentElement.lang = nextLanguage;
		void i18n.changeLanguage(nextLanguage);
		void navigate({
			to: getLocalizedPath(pathname, nextLanguage),
			search: true,
			hash: true,
			replace: true,
		});
	}

	function closeMobileMenu() {
		setIsMobileMenuOpen(false);
	}

	function renderNavigationControls(idPrefix: "desktop" | "mobile") {
		const isMobile = idPrefix === "mobile";
		const linkClassName = isMobile ? "h-10 justify-start" : "px-3";
		const fieldClassName = isMobile
			? "flex items-center justify-between gap-3 rounded-md border border-zinc-200 bg-white px-3 py-2 text-zinc-600 text-xs dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
			: "flex items-center gap-2 text-zinc-600 text-xs dark:text-zinc-400";
		const childAgeId = `${idPrefix}-child-age`;
		const languageId = `${idPrefix}-app-language`;
		const fluidEffectLabel = t(
			isFluidEffectEnabled ? "nav.disableFluidEffect" : "nav.enableFluidEffect",
		);

		return (
			<>
				{navigationItems.map((item) => (
					<Button
						asChild
						className={linkClassName}
						key={item.to}
						size="sm"
						variant={isMobile ? "outline" : "default"}
					>
						<Link
							onClick={isMobile ? closeMobileMenu : undefined}
							params={{ language }}
							to={item.to}
						>
							{t(item.label)}
						</Link>
					</Button>
				))}
				{isMobile && (
					<div className="mt-4 w-full border-zinc-200 border-t pt-6 dark:border-zinc-800/70">
						<div className="font-semibold text-lg text-zinc-950 dark:text-zinc-50">
							{t("nav.preferences")}
						</div>
					</div>
				)}
				<label className={fieldClassName} htmlFor={childAgeId}>
					<UserCheck className="size-4" aria-hidden="true" />
					<span>{t("nav.age")}</span>
					<Select
						aria-label={t("nav.childAge")}
						className={
							isMobile ? "h-9 w-32 px-2 text-xs" : "h-8 w-24 px-2 text-xs"
						}
						disabled={isLearningPage}
						id={childAgeId}
						onValueChange={(value) => changeChildAge(Number(value))}
						options={childAgeOptions.map((age) => ({
							label: t("nav.ageOption", { age }),
							value: String(age),
						}))}
						value={String(childAgeOverride ?? childAge)}
					/>
				</label>
				<label className={fieldClassName} htmlFor={languageId}>
					<span className="flex items-center gap-2">
						<Languages className="size-4" aria-hidden="true" />
						<span>{t("nav.language")}</span>
					</span>
					<Select
						aria-label={t("nav.selectLanguage")}
						className={
							isMobile ? "h-9 w-40 px-2 text-xs" : "h-8 w-32 px-2 text-xs"
						}
						id={languageId}
						onValueChange={(value) => changeLanguage(toLanguage(value))}
						options={languageOptions.map((option) => ({
							label: option.label,
							value: option.value,
						}))}
						value={language}
					/>
				</label>
				<Button
					aria-label={t("nav.toggleTheme")}
					className={isMobile ? "h-10 justify-start" : undefined}
					onClick={toggleTheme}
					size="sm"
					variant="outline"
				>
					<Sun aria-hidden="true" className="hidden dark:block" />
					<Moon aria-hidden="true" className="dark:hidden" />
					{isMobile && <span>{t("nav.toggleTheme")}</span>}
				</Button>
				{!isMobile && (
					<Button
						aria-label={fluidEffectLabel}
						aria-pressed={isFluidEffectEnabled}
						onClick={toggleFluidEffect}
						size="sm"
						title={fluidEffectLabel}
						variant="outline"
					>
						<Sparkles className={isFluidEffectEnabled ? "text-pink-500" : ""} />
					</Button>
				)}
			</>
		);
	}

	return (
		<MuzaAssistantProvider>
			<FluidCursor enabled={isFluidEffectEnabled && !isLearningLesson} />
			<div className="relative isolate flex min-h-screen flex-col bg-white text-zinc-950 dark:bg-zinc-950 dark:text-zinc-300">
				{isLearningLesson ? (
					<div
						aria-hidden="true"
						className="pointer-events-none absolute inset-0 -z-10 bg-gray-200 dark:bg-zinc-950"
					/>
				) : (
					<ApplicationBackground />
				)}
				<header className="shrink-0 border-zinc-200 border-b bg-pink-50 dark:border-zinc-800 dark:bg-zinc-900">
					<div className="mx-auto flex min-h-14 max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-2">
						<Link
							className="font-semibold text-lg dark:text-zinc-300"
							params={{
								language,
							}}
							to="/$language"
						>
							Sofinka
						</Link>

						{isLearningLesson ? (
							<div className="flex items-center gap-3">
								<Link
									to="/$language/learn/$courseId"
									params={{ language, courseId: MATH_COURSE_ID }}
									className="text-sm underline-offset-4 hover:underline"
								>
									{learningCopy[language].title}
								</Link>
								<Select
									aria-label={t("nav.selectLanguage")}
									className="h-10 w-28 text-xs"
									onValueChange={(value) => changeLanguage(toLanguage(value))}
									options={languageOptions}
									value={language}
								/>
							</div>
						) : (
							<>
								<nav className="hidden flex-wrap items-center justify-end gap-2 text-sm md:flex">
									{renderNavigationControls("desktop")}
								</nav>

								<div className="flex items-center gap-2 md:hidden">
									<MuzaAssistant
										age={childAgeOverride}
										trigger={
											<Button
												aria-label={muzaCopy.title}
												size="sm"
												title={muzaCopy.title}
												variant="outline"
											>
												<MessageCircle />
											</Button>
										}
									/>

									<Dialog
										open={isMobileMenuOpen}
										onOpenChange={setIsMobileMenuOpen}
									>
										<DialogTrigger asChild>
											<Button
												aria-label={t("nav.openMenu")}
												size="sm"
												variant="outline"
											>
												<Menu />
											</Button>
										</DialogTrigger>
										<DialogSideContent className="">
											<DialogTitle className="pr-8">
												{t("nav.menu")}
											</DialogTitle>
											<DialogDescription className="sr-only">
												{t("nav.preferences")}
											</DialogDescription>
											<nav className="grid justify-items-end gap-3 text-sm">
												{renderNavigationControls("mobile")}
											</nav>
										</DialogSideContent>
									</Dialog>
								</div>
							</>
						)}
					</div>

					{isTransitioning && (
						<div className="h-0.5 bg-zinc-950 dark:bg-zinc-50" />
					)}
				</header>

				<main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 py-8">
					{children}
				</main>
				{!isLearningLesson && (
					<div className="hidden md:block">
						<MuzaAssistant age={childAgeOverride} />
					</div>
				)}
			</div>
		</MuzaAssistantProvider>
	);
}

function getLanguageFromPathname(pathname: string): Language {
	const [language] = pathname.split("/").filter(Boolean);

	return toLanguage(language);
}
