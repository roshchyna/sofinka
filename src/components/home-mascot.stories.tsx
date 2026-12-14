import type { Meta, StoryObj } from "@storybook/react-vite";
import { HomeMascot } from "./home-mascot";
import { HomeSnowflakes } from "./home-snowflakes";

const meta = {
	title: "Muza/Home mascot",
	component: HomeMascot,
	tags: ["autodocs"],
} satisfies Meta<typeof HomeMascot>;
export default meta;
export const Default: StoryObj<typeof meta> = {};

export const Halloween: StoryObj<typeof meta> = {
	args: { accessory: "witch-hat" },
};

export const WinterHolidays: StoryObj<typeof meta> = {
	args: { accessory: "santa-hat" },
	render: (args) => (
		<div className="isolate grid min-h-64 place-items-center">
			<HomeSnowflakes />
			<HomeMascot {...args} />
		</div>
	),
};
