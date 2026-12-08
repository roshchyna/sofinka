// @vitest-environment jsdom

import {
	cleanup,
	fireEvent,
	render,
	screen,
	within,
} from "@testing-library/react";
import { afterEach, assert, expect, it, vi } from "vitest";
import ApplicationShell from "@/common/application-shell";
import { getHomeQuestions } from "@/data/home-questions";
import i18n from "@/i18n";
import { languages } from "@/i18n/languages";
import {
	childAgeOptions,
	getChildAge,
	saveChildAge,
} from "@/lib/child-age-storage";
import { Route } from "./$language.index";

vi.mock("@tanstack/react-router", async (importOriginal) => ({
	...(await importOriginal<typeof import("@tanstack/react-router")>()),
	useNavigate: () => vi.fn(),
	useRouterState: () => "/en",
	Link: ({ children }: { children: React.ReactNode }) => (
		<a href="/">{children}</a>
	),
}));

vi.mock("@/components/fluid-cursor", () => ({ FluidCursor: () => null }));
vi.mock("@/components/muza-assistant", () => ({ default: () => null }));
vi.mock("@/components/home-mascot", () => ({ HomeMascot: () => null }));

afterEach(() => {
	cleanup();
	window.localStorage.clear();
	vi.unstubAllGlobals();
});

it("updates the same eight interaction types and clears answers when the age changes", async () => {
	vi.stubGlobal("matchMedia", () => ({
		matches: false,
		addEventListener: vi.fn(),
		removeEventListener: vi.fn(),
	}));
	await i18n.changeLanguage("en");
	saveChildAge(3);
	const HomePage = Route.options.component;
	assert(HomePage);
	await HomePage.preload?.();
	render(
		<ApplicationShell>
			<HomePage />
		</ApplicationShell>,
	);

	const quiz = within(screen.getByRole("main"));
	const navigation = within(screen.getByRole("navigation"));
	const ageSelector = navigation.getByRole("combobox", { name: "Child age" });
	expect(
		navigation.getByRole("combobox", { name: "Select language" }),
	).toBeTruthy();
	expect(quiz.queryByRole("combobox", { name: "Child age" })).toBeNull();
	expect(quiz.queryByText(/Try \d+ question types/)).toBeNull();
	expect(ageSelector.textContent).toBe("3 years");
	expect(
		quiz.getByRole("heading", { name: "What number does 🍎 show?" }),
	).toBeTruthy();
	const input = quiz.getByRole("textbox");
	fireEvent.change(input, { target: { value: "3" } });
	expect((input as HTMLInputElement).value).toBe("3");

	fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
	const mobileMenu = within(screen.getByRole("dialog", { name: "Menu" }));
	expect(
		mobileMenu.getByRole("combobox", { name: "Select language" }),
	).toBeTruthy();
	const mobileAgeSelector = mobileMenu.getByRole("combobox", {
		name: "Child age",
	});
	expect(mobileAgeSelector.textContent).toBe("3 years");
	fireEvent.keyDown(mobileAgeSelector, { key: "ArrowDown" });
	expect(screen.getAllByRole("option")).toHaveLength(8);
	fireEvent.click(screen.getByRole("option", { name: "10 years" }));
	expect(getChildAge()).toBe(10);
	expect(mobileAgeSelector.textContent).toBe("10 years");
	fireEvent.keyDown(screen.getByRole("dialog", { name: "Menu" }), {
		key: "Escape",
	});

	expect(ageSelector.textContent).toBe("10 years");
	expect(
		quiz.getByRole("heading", {
			name: "What number does 100 ÷ 4 show?",
		}),
	).toBeTruthy();
	expect(
		quiz.queryByRole("heading", { name: "What number does 🍎 show?" }),
	).toBeNull();
	expect((quiz.getByRole("textbox") as HTMLInputElement).value).toBe("");
	for (const format of [
		"Single answer",
		"Multiple answers",
		"True / false",
		"Matching",
		"Order",
		"Sorting",
		"Text input",
		"Odd one out",
	]) {
		expect(quiz.getByText(format, { exact: true })).toBeTruthy();
	}
});

it("provides all eight active formats for every age and language", () => {
	const formats = [
		"single-choice",
		"multiple-choice",
		"true-false",
		"matching",
		"ordering",
		"sorting",
		"text-input",
		"odd-one-out",
	];

	for (const language of languages) {
		for (const age of childAgeOptions) {
			const questions = getHomeQuestions(language, age);
			expect(questions.map((question) => question.type)).toEqual(formats);
			expect(
				questions.every((question) => question.title && question.explanation),
			).toBe(true);
		}
	}
});
