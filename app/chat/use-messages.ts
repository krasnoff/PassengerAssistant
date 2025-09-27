import { BubblesArrayHandle } from "@/components/molecules/bubbles-array/bubbles-array";
import { Methods } from "@/enums/methods.enum";
import useFetchData from "@/hooks/use-fetch-data";
import { Message } from "@/types/message";
import { getVerifiedLocation } from "@/utils/verifyLocationTime";
import { useCallback, useEffect, useRef, useState } from "react";

const useMessages = () => {
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState<Message[]>([]);
    // const [currentTime, setCurrentTime] = useState<string | null>(null);
    // [location, setLocation] = useState<LocationCoord | null>(null);
    const { data, error, loading, fetchData } = useFetchData('api/actions', Methods.POST, {});
    const bubblesRef = useRef<BubblesArrayHandle>(null);
    
    const canSend = input.trim().length > 0;

    const sortMessage = (unsortedMessages: Message[]) => {
        unsortedMessages = unsortedMessages.sort((a, b) => b.id.localeCompare(a.id));
        setMessages(unsortedMessages);
        setTimeout(() => bubblesRef.current?.scrollToBottom(), 50);
    }
    
    const insertMessage = (message: Message) => {
        let newmessage = [message, ...messages];
        sortMessage(newmessage);
    }
    
    // initiate sending a message
    const sendMessage = useCallback(async () => {
        if (!canSend) return;

        const text = input.trim();
        setInput("");

        const tempId = Date.now().toString();
        const userMessage: Message = {
            id: tempId,
            role: "user",
            content: text,
            pending: true,
        };

        insertMessage(userMessage);
    }, [canSend, input]);

    // handle outgoing messages
    useEffect(() => {
        const maybeSend = async () => {
            if (
                messages.length > 0 &&
                messages[0].role === 'user' &&
                messages[0].pending === true
            ) {
                messages[0].pending = false; // mark as sent
                const  context  = await runChecks();
                fetchData({
                    args: context,
                    messages: messages.sort((a, b) => a.id.localeCompare(b.id)).map(element => {
                        return { role: element.role, content: element.content }
                    })
                });

                let newmessage = [...messages];
                sortMessage(newmessage);
            }
        };

        maybeSend();
    }, [messages]);

    // handle incomming messages
    useEffect(() => {
        if (data &&
            data.role !== 'user' &&
            data.content &&
            messages.length > 0 &&
            messages[0].role === 'user' &&
            messages[0].pending === false
        ) {
            const aiMessage: Message = {
                id: Date.now().toString(),
                role: data.role,
                content: data.content,
                pending: false,
            }
            insertMessage(aiMessage);
        }
    }, [data]);

    const runChecks = async () => {
        let coordinates = null;
        let currentTime = null;

        if (__DEV__) {
            coordinates = { latLng: { latitude: 40.72907716964066, longitude: -73.86176904146028 } };
        } else {
            try {
                const loc = await getVerifiedLocation({ requiredAccuracyM: 50, maxAgeMs: 15_000 });
                coordinates = { latLng: { latitude: loc.coords.latitude, longitude: loc.coords.longitude }};
                console.log(
                    `Location: lat=${loc.coords.latitude}, lon=${loc.coords.longitude}, ${loc.detail}, verified=${loc.verified}`
                );
            } catch (e: any) {
                console.log(`Location error: ${e?.message ?? String(e)}`);
            }
        }     

        // Current UTC time as Date object
        const now = new Date();

        // ISO 8601 UTC string (e.g., "2025-09-17T06:22:15.123Z")
        const utcString = now.toISOString();

        // setCurrentTime(utcString);
        currentTime = utcString;

        return { coordinates, currentTime };
        
    };

    return { loading, messages, setInput, sendMessage, bubblesRef };
}

export default useMessages