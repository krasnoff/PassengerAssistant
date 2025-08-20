import type { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { TypingIndicator } from './typing-indicator';

const meta = {
  component: TypingIndicator,
  decorators: [
    (Story) => (
      <View style={{ flex: 1, alignItems: 'center', paddingTop: 10 }}>
        <Story />
      </View>
    ),
  ],
} satisfies Meta<typeof TypingIndicator>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    
  },
};

