import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import Address from './Address';

const defaultArgs = {
	streetAddress: '1802 Chukka Hina',
	address2: undefined,
	city: 'Durant',
	state: 'Oklahoma',
	zip: '74701',
};

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
	title: 'CNO Core/Address',
	component: Address,
	// More on argTypes: https://storybook.js.org/docs/api/argtypes
	argTypes: {
		streetAddress: {
			control: 'text',
			description: 'Street address line 1',
		},
		address2: {
			control: 'text',
			description: 'Street address line 2 (optional)',
		},
		city: {
			control: 'text',
			description: 'City name',
		},
		state: {
			control: 'text',
			description: 'State as abbreviation or Full Name',
		},
		zip: {
			control: 'text',
			description: 'ZIP or Postal Code',
		},
		enableGoogleMaps: {
			control: 'boolean',
			description: 'Enable Google Maps link',
		},
		breakEachLine: {
			control: 'boolean',
			description: 'Display the address with each part on its own line',
		},
		fontFamily: {
			control: { type: 'select' },
			options: ['headings', 'body'],
			description: 'Font family to use for the address',
			default: 'body',
		},
	},
	args: { ...defaultArgs, breakEachLine: true, enableGoogleMaps: true },
} satisfies Meta<typeof Address>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Default: Story = {
	args: {
		...defaultArgs,
		enableGoogleMaps: true,
		breakEachLine: true,
		fontFamily: 'body',
	},
};

export const SingleLine: Story = {
	args: {
		...Default.args,
		breakEachLine: false,
	},
};
export const WithSecondAddress: Story = {
	args: {
		...Default.args,
		address2: 'Suite 102',
	},
};
export const WithSecondAddressSingleLine: Story = {
	args: {
		...Default.args,
		address2: 'Suite 102',
		breakEachLine: false,
	},
};
