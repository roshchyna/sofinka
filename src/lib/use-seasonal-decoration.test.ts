import { describe, expect, it } from "vitest";
import { getSeasonalDecoration } from "./use-seasonal-decoration";

describe("getSeasonalDecoration", () => {
	const halloween = { accessory: "witch-hat", snowflakes: false };
	const winterHolidays = { accessory: "santa-hat", snowflakes: true };
	const winter = { accessory: undefined, snowflakes: true };

	it.each([
		[new Date(2027, 9, 24, 23, 59), undefined],
		[new Date(2027, 9, 25), halloween],
		[new Date(2027, 9, 31, 23, 59), halloween],
		[new Date(2027, 10, 1), undefined],
		[new Date(2026, 11, 14, 23, 59), undefined],
		[new Date(2026, 11, 15), winterHolidays],
		[new Date(2026, 11, 31), winterHolidays],
		[new Date(2027, 0, 1), winterHolidays],
		[new Date(2027, 0, 7, 23, 59), winterHolidays],
		[new Date(2027, 0, 8), winter],
		[new Date(2027, 0, 31, 23, 59), winter],
		[new Date(2027, 1, 1), undefined],
	])("returns the decoration for local date %s", (date, decoration) => {
		expect(getSeasonalDecoration(date)).toEqual(decoration);
	});
});
