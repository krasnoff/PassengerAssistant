import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { View } from 'react-native';
import { InputPrompt } from './inputPrompt';

const meta = {
  component: InputPrompt,
  decorators: [
    (Story) => (
      <View style={{ flex: 1, alignItems: 'center', alignSelf: 'center', paddingTop: 10, width: '80%' }}>
        <Story />
      </View>
    ),
  ],
} satisfies Meta<typeof InputPrompt>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    value: '',
    changeHandler: () => {},
  },
  render: (args) => {
    const [value, setValue] = useState('');

    const changeHandler = (str: string) => {
        setValue(str);
        console.log('Input changed:', str); // Optional: log the input change
    };

    return <InputPrompt {...args} value={value} changeHandler={changeHandler} />;
  },
};
