import { toast } from "sonner";

import i18n from "@/i18n";

const svgNamespace = "http://www.w3.org/2000/svg";
const colors = [
	"#26ccff",
	"#a25afd",
	"#ff5e7e",
	"#88ff5a",
	"#fcff42",
	"#ffa62d",
	"#ff36ff",
];
const shapes = ["circle", "rectangle", "rectangle", "strip", "strip"] as const;
const duration = 2500;
const burstCount = 3;
const particlesPerBurst = 40;
const burstInterval = 70;
const spread = (100 * Math.PI) / 180;

function createParticle() {
	const shape = shapes[Math.floor(Math.random() * shapes.length)];
	const size = 6 + Math.random() * 6;
	const particle = document.createElementNS(
		svgNamespace,
		shape === "circle" ? "circle" : "rect",
	);
	if (shape === "circle") {
		particle.setAttribute("r", String(size / 2));
	} else {
		const width = size * (shape === "strip" ? 0.3 : 0.7);
		const height = size * (shape === "strip" ? 2 : 1);
		particle.setAttribute("x", String(-width / 2));
		particle.setAttribute("y", String(-height / 2));
		particle.setAttribute("width", String(width));
		particle.setAttribute("height", String(height));
		particle.setAttribute("rx", "1");
	}
	particle.setAttribute(
		"fill",
		colors[Math.floor(Math.random() * colors.length)],
	);
	particle.setAttribute("opacity", "0");
	return particle;
}

function particleKeyframes(width: number): Keyframe[] {
	const angle = -Math.PI / 2 + (Math.random() - 0.5) * spread;
	const distance = 120 + Math.random() * 220;
	const horizontal = Math.cos(angle) * distance * Math.min(1, width / 500);
	const vertical = Math.sin(angle) * distance;
	const drift = (Math.random() - 0.5) * 80;
	const wobble = Math.random() * Math.PI * 2;
	const turns = 2 + Math.random() * 4;
	const rotation = Math.random() * 360;

	return Array.from({ length: 41 }, (_, frame) => {
		const progress = frame / 40;
		const launch = 1 - Math.exp(-10 * progress);
		const x =
			horizontal * launch +
			drift * progress +
			(Math.sin(wobble + progress * 16) - Math.sin(wobble)) * 12 * launch;
		const y = vertical * launch + 500 * progress ** 2;
		const pop = Math.min(1, progress / 0.05);
		const flip = Math.cos(progress * turns * Math.PI * 2);
		return {
			transform: `translate(${x}px, ${y}px) rotate(${rotation + progress * 120}deg) scale(${pop * flip}, ${pop})`,
			opacity: Math.min(1, 2 * (1 - progress)),
		};
	});
}

function fireConfetti() {
	if (
		typeof window === "undefined" ||
		window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
		typeof Element.prototype.animate !== "function"
	) {
		return;
	}

	const { innerWidth: width, innerHeight: height } = window;
	const svg = document.createElementNS(svgNamespace, "svg");
	svg.setAttribute("aria-hidden", "true");
	svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
	svg.setAttribute("preserveAspectRatio", "none");
	svg.setAttribute("class", "pointer-events-none fixed inset-0 z-50 size-full");
	document.body.append(svg);

	for (let burst = 0; burst < burstCount; burst += 1) {
		const origin = document.createElementNS(svgNamespace, "g");
		const x = width * (0.2 + burst * 0.3);
		const y = height * (0.4 + Math.random() * 0.12);
		origin.setAttribute("transform", `translate(${x} ${y})`);
		svg.append(origin);

		for (let index = 0; index < particlesPerBurst; index += 1) {
			const particle = createParticle();
			origin.append(particle);
			particle.animate(particleKeyframes(width), {
				duration,
				delay: burst * burstInterval,
			});
		}
	}

	window.setTimeout(() => svg.remove(), duration + burstCount * burstInterval);
}

export function rewardCorrectAnswer() {
	fireConfetti();
	toast.success(i18n.t("reward.correctAnswerToast"));
}
