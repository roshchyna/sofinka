import { useSyncExternalStore } from "react";
import {
	CHILD_AGE_CHANGED_EVENT,
	DEMO_CHILD_AGE,
	getChildAge,
} from "./child-age-storage";

function subscribeToChildAge(onChange: () => void) {
	window.addEventListener(CHILD_AGE_CHANGED_EVENT, onChange);
	window.addEventListener("storage", onChange);

	return () => {
		window.removeEventListener(CHILD_AGE_CHANGED_EVENT, onChange);
		window.removeEventListener("storage", onChange);
	};
}

export function useChildAge() {
	return useSyncExternalStore(
		subscribeToChildAge,
		getChildAge,
		() => DEMO_CHILD_AGE,
	);
}
