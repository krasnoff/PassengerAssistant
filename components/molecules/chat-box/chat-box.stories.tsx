import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { View } from 'react-native';
import { ChatBox } from './chat-box';

const meta = {
  component: ChatBox,
  decorators: [
    (Story) => (
      <View style={{ flex: 1, alignItems: 'center', alignSelf: 'center', paddingTop: 10, width: '80%' }}>
        <Story />
      </View>
    ),
  ],
} satisfies Meta<typeof ChatBox>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    submitMessageHandler: () => {},
    textChangeHandler: () => {},
  },
  render: (args) => {
    const [value, setValue] = useState('');

    const submitMessageHandler = (str: string) => {
        setValue(str);
        console.log('Input changed:', str); // Optional: log the input change
    };

    return <ChatBox {...args} submitMessageHandler={submitMessageHandler} />;
  },
};