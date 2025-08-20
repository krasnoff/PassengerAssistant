import { DaySeparator } from '@/components/atoms/day-seperator/day-seperator';
import { SingleBubble } from '@/components/atoms/single-bubble/single-bubble';
import { Message } from '@/types/message';
import { shouldShowDaySeparator } from "@/utils/should-show-day-seperator";
import { useRouter } from 'expo-router';
import React, { forwardRef, useCallback, useImperativeHandle, useRef } from 'react';
import { FlatList, Platform, Pressable, StyleSheet, View } from 'react-native';

export interface BubblesArrayProps {
    messages: Message[];
}

export type BubblesArrayHandle = {
    scrollToBottom: () => void;
};

export const BubblesArray = forwardRef<BubblesArrayHandle, BubblesArrayProps>(({ messages }, ref) => {

    const listRef = useRef<FlatList<Message>>(null);
    const router = useRouter();

    useImperativeHandle(ref, () => ({
        scrollToBottom: () => {
            listRef.current?.scrollToOffset({ offset: 0, animated: true });
        },
    }));

    // Use a ref to track if we should scroll after content changes
    const shouldScrollRef = React.useRef(false);

    // Set flag when messages change
    React.useEffect(() => {
        shouldScrollRef.current = true;
    }, [messages.length]);

    // Handler for content size change
    const handleContentSizeChange = () => {
        if (shouldScrollRef.current) {
            listRef.current?.scrollToOffset({ offset: 0, animated: true });
            shouldScrollRef.current = false;
        }
    };

    const renderItem = useCallback(
        ({ item, index }: { item: Message; index: number }) => {
            const previous = messages[index + 1];
            const showDay = shouldShowDaySeparator(item.createdAt, previous?.createdAt);
            return (
                <View style={styles.marginTop}>
                    {showDay && <Pressable onLongPress={() => router.push("/storybook")}><DaySeparator ts={item.createdAt} /></Pressable>}
                    <SingleBubble
                        message={item}
                        isMe={item.role === "user"}
                        isFirstAfterOther={previous && previous.role !== item.role}
                    />
                </View>
            );
        },
        [messages]
    );

    const keyExtractor = useCallback((m: Message) => m.id, []);

    return (
        <View style={{ height: '100%' }}>
            <FlatList
                ref={listRef}
                data={messages}
                keyExtractor={keyExtractor}
                renderItem={renderItem}
                inverted
                contentContainerStyle={styles.listContent}
                maintainVisibleContentPosition={{ minIndexForVisible: 0 }}
                keyboardShouldPersistTaps="handled"
                removeClippedSubviews
                initialNumToRender={20}
                windowSize={12}
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
                style={[{ flex: 1 }]}
                onContentSizeChange={handleContentSizeChange}
                {...(Platform.OS === 'web' ? { className: 'hide-scrollbar' } : {})}
            />
        </View>
    );
});

export const styles = StyleSheet.create({
    listContent: { paddingVertical: 8, paddingHorizontal: 12 },
    marginTop: {
        marginTop: 8,
    },
});

// Hide scrollbar for web (Chrome, Safari, Opera, Firefox, IE)
if (typeof document !== 'undefined') {
    const style = document.createElement('style');
    style.innerHTML = `
        .hide-scrollbar::-webkit-scrollbar { display: none !important; }
        .hide-scrollbar { scrollbar-width: none !important; -ms-overflow-style: none !important; }
    `;
    document.head.appendChild(style);
}

