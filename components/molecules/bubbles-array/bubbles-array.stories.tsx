import { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { BubblesArray } from './bubbles-array';

const meta = {
    title: 'Molecules/bubbles-array',
    component: BubblesArray,
    decorators: [
        (Story) => (
            <View style={{ 
                flex: 1, 
                alignItems: 'center', 
                alignSelf: 'center', 
                paddingTop: 10, 
                width: '100%',
                backgroundColor: '#F0F0F3'
            }}>
                <Story />
            </View>
        ),
    ],
} satisfies Meta<typeof BubblesArray>;

export default meta;

type Story = StoryObj<any>;

export const Default: Story = {
    args: {
        messages: [
            {
                id: "m3",
                role: "assistant",
                content: "Hey! I’m your AI. Ask me anything 🤖",
                createdAt: Date.now() - 1000 * 60 * 60 * 2,
            },
            {
                id: "m2",
                role: "user",
                content: "Great—can you help me draft a message?",
                createdAt: Date.now() - 1000 * 60 * 60 * 2 + 30_000,
            },
            {
                id: "m1",
                role: "assistant",
                content: "Sure. What tone are you going for?",
                createdAt: Date.now() - 1000 * 60 * 60 * 2 + 60_000,
            },
        ]
    },
};