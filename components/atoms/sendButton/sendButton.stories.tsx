import type { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { SendButton } from './sendButton';

const meta = {
  component: SendButton,
  decorators: [
    (Story) => (
      <View style={{ flex: 1, alignItems: 'center', paddingTop: 10 }}>
        <Story />
      </View>
    ),
  ],
} satisfies Meta<typeof SendButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    canSend: true,
    sendMessage: () => {
      console.log("Message sent!");
    },
  },
};

export const Disabled: Story = {
  args: {
    canSend: false,
    sendMessage: () => {
      console.log("Message not sent!");
    },
  },
};