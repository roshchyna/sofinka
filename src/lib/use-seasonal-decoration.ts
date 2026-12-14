import { useSyncExternalStore } from "react";

const halloween = { accessory: "witch-hat", snowflakes: false } as const;
const winterHolidays = { accessory: "santa-hat", snowflakes: true } as const;
const winter = { accessory: undefined, snowflakes: true } as const;

export function getSeasonalDecoration(date = new Date()) {
	const month = date.getMonth();
	const day = date.getDate();

	if (month === 9 && day >= 25) {
		return halloween;
	}
	if ((month === 11 && day >= 15) || (month === 0 && day <= 7)) {
		return winterHolidays;
	}
	if (month === 0) {
		return winter;
	}
	return undefined;
}

function subscribe(onChange: () => void) {
	const interval = window.setInterval(onChange, 60_000);
	window.addEventListener("focus", onChange);

	return () => {
		window.clearInterval(interval);
		window.removeEventListener("focus", onChange);
	};
}

export function useSeasonalDecoration() {
	return useSyncExternalStore(
		subscribe,
		getSeasonalDecoration,
		() => undefined,
	);
}
