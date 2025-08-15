import { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { SingleBubble } from './single-bubble';

const meta: Meta<typeof SingleBubble> = {
    title: 'Atoms/singleBubble',
    component: SingleBubble,
    args: {
        message: {
            id: "m3",
            role: "assistant",
            text: "Hey! I’m your AI. Ask me anything 🤖",
            createdAt: Date.now() - 1000 * 60 * 60 * 2,
        },
        isMe: false,
    },
    decorators: [
        (Story) => (
            <View style={{
                flex: 1,
                alignItems: 'center',
                alignSelf: 'center',
                paddingTop: 10,
                width: '100%',
                backgroundColor: '#F0F0F3',
                
            }}>
                <Story />
            </View>
        ),
    ],
};

export default meta;

type Story = StoryObj<typeof SingleBubble>;

export const Default: Story = {
    args: {
        message: {
            id: "m3",
            role: "assistant",
            text: "Hey! I’m your AI. Ask me anything 🤖",
            createdAt: Date.now() - 1000 * 60 * 60 * 2,
        },
        isMe: false,
        isFirstAfterOther: false
    },
};

export const itsMe: Story = {
    args: {
        message: {
            id: "m2",
            role: "user",
            text: "Great—can you help me draft a message?",
            createdAt: Date.now() - 1000 * 60 * 60 * 2 + 30_000,
        },
        isMe: true,
        isFirstAfterOther: false
    },
};

export const firstTimeSender: Story = {
    args: {
        message: {
            id: "m1",
            role: "assistant",
            text: "Sure. What tone are you going for?",
            createdAt: Date.now() - 1000 * 60 * 60 * 2 + 60_000,
        },
        isMe: false,
        isFirstAfterOther: true
    },
};

export const firstTimeMe: Story = {
    args: {
        message: {
            id: "m1",
            role: "assistant",
            text: "Sure. What tone are you going for?",
            createdAt: Date.now() - 1000 * 60 * 60 * 2 + 60_000,
        },
        isMe: true,
        isFirstAfterOther: true
    },
};

export const senderLongText: Story = {
    args: {
        message: {
            id: "m1",
            role: "assistant",
            text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
            createdAt: Date.now() - 1000 * 60 * 60 * 2 + 60_000,
        },
        isMe: false,
        isFirstAfterOther: false
    },
};

export const meLongText: Story = {
    args: {
        message: {
            id: "m1",
            role: "assistant",
            text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
            createdAt: Date.now() - 1000 * 60 * 60 * 2 + 60_000,
        },
        isMe: true,
        isFirstAfterOther: false
    },
};