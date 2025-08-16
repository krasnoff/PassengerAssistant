import { SingleBubble } from '@/components/atoms/single-bubble/single-bubble';
import { DaySeparator } from '@/components/day-seperator';
import { Message } from '@/types/message';
import { shouldShowDaySeparator } from "@/utils/should-show-day-seperator";
import React, { useCallback, useRef } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';

export interface BubblesArrayProps {
    messages: Message[];
}

export const BubblesArray = ({ messages }: BubblesArrayProps) => {
    const listRef = useRef<FlatList<Message>>(null);
    
    const renderItem = useCallback(
        ({ item, index }: { item: Message; index: number }) => {
            const previous = messages[index + 1];
            const showDay = shouldShowDaySeparator(item.createdAt, previous?.createdAt);
            return (
                <View style={styles.marginTop}>
                    {showDay && <DaySeparator ts={item.createdAt} />}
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
        <View>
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
            />
        </View>
    );
};

export const styles = StyleSheet.create({
    listContent: { paddingVertical: 8, paddingHorizontal: 12 },
    marginTop: {
        marginTop: 8,
    },
});

