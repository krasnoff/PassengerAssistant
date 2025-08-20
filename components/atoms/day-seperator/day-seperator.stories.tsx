import type { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { DaySeparator } from './day-seperator';

const meta = {
  component: DaySeparator,
  decorators: [
    (Story) => (
      <View style={{ flex: 1, alignItems: 'center', paddingTop: 10 }}>
        <Story />
      </View>
    ),
  ],
} satisfies Meta<typeof DaySeparator>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    ts: Date.now(),
  },
};

