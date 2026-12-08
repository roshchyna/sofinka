// @vitest-environment jsdom

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
	cleanup,
	fireEvent,
	render,
	screen,
	waitFor,
	within,
} from "@testing-library/react";
import { afterEach, assert, expect, it, vi } from "vitest";
import i18n from "@/i18n";
import { getQuestions } from "@/lib/questions-storage";
import { Route } from "@/routes/$language.constructor.index";

afterEach(() => {
	cleanup();
	window.localStorage.clear();
	vi.unstubAllGlobals();
});

it("opens manual creation in a dialog and closes it after saving", async () => {
	vi.stubGlobal(
		"ResizeObserver",
		class {
			observe() {}
			unobserve() {}
			disconnect() {}
		},
	);
	await i18n.changeLanguage("en");
	const oldQuestion = {
		id: 42,
		title: "Saved question from an older version",
		type: "retired-format",
	};
	window.localStorage.setItem(
		"sofinka.questions.en",
		JSON.stringify([oldQuestion]),
	);
	const ConstructorPage = Route.options.component;
	assert(ConstructorPage);
	await ConstructorPage.preload?.();
	render(
		<QueryClientProvider client={new QueryClient()}>
			<ConstructorPage />
		</QueryClientProvider>,
	);

	expect(screen.queryByText(oldQuestion.title, { exact: false })).toBeNull();
	const manualButton = screen.getByRole("button", {
		name: "Create a question manually",
	});
	expect(screen.queryByLabelText("Question", { exact: true })).toBeNull();
	fireEvent.click(manualButton);

	const dialog = screen.getByRole("dialog", {
		name: "Create a question manually",
	});
	const form = within(dialog);
	fireEvent.keyDown(form.getByRole("combobox", { name: "Question type" }), {
		key: "ArrowDown",
	});
	expect(screen.getAllByRole("option")).toHaveLength(8);
	fireEvent.click(screen.getByRole("option", { name: "Single answer" }));

	fireEvent.click(form.getByRole("button", { name: "Save" }));
	expect(form.getByText("Add a question title.")).toBeTruthy();

	const title = "What is seven plus five?";
	fireEvent.change(form.getByLabelText("Question", { exact: true }), {
		target: { value: title },
	});
	fireEvent.click(form.getByRole("button", { name: "Cancel" }));
	expect(screen.queryByRole("dialog")).toBeNull();
	await waitFor(() =>
		expect(document.activeElement === manualButton).toBe(true),
	);

	fireEvent.click(manualButton);
	const reopenedDialog = within(screen.getByRole("dialog"));
	expect(reopenedDialog.getByDisplayValue(title)).toBeTruthy();
	fireEvent.click(reopenedDialog.getByRole("button", { name: "Save" }));

	expect(screen.queryByRole("dialog")).toBeNull();
	expect(screen.getByText((text) => text.endsWith(title))).toBeTruthy();
	expect(getQuestions("en")[0]).toEqual(oldQuestion);
	expect(getQuestions("en").at(-1)?.title).toBe(title);
});
