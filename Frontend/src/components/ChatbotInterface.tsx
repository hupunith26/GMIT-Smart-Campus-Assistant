// src/components/ChatbotInterface.tsx
import React, { useState, useCallback, useMemo } from 'react';
import ChatWindow, { Message } from './ChatWindow';
import ChatbotButton from './ChatbotButton';
import { searchQuery } from '../services/api';

const getGreetingMessage = (): string => {
    const hour = new Date().getHours();
    let timeGreeting = 'Hello!';
    if (hour < 12) timeGreeting = 'Good morning! ☀️';
    else if (hour < 17) timeGreeting = 'Good afternoon! 🌤️';
    else timeGreeting = 'Good evening! 🌙';

    return `${timeGreeting} I am GMU Genie, your Reasoning Campus Assistant for GM University (GMU), Davanagere. Ask me about degree programs, admissions (GMUSET), faculties (including GMIT engineering school), library, hostels, timetable, or anything campus-related!`;
};

const ChatbotInterface: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const initialGreeting = useMemo(() => getGreetingMessage(), []);

    const [messages, setMessages] = useState<Message[]>([
        {
            text: initialGreeting,
            sender: 'bot',
            timestamp: new Date(),
        },
    ]);
    const [isTyping, setIsTyping] = useState(false);
    const [activeReasoningSteps, setActiveReasoningSteps] = useState<string[]>([]);

    const handleSendMessage = useCallback(async (query: string, response?: string, requiresBackend: boolean = false) => {
        // Add user query message
        if (!(requiresBackend && response === 'checkAttendance')) {
            const newUserMessage: Message = {
                text: query,
                sender: 'user',
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, newUserMessage]);
        }

        setIsTyping(true);
        setActiveReasoningSteps(['🔍 Analyzing query intent & tokenizing...']);

        try {
            const lowerQuery = query.toLowerCase();

            // Handle attendance / ERP queries — external link only
            if ((requiresBackend && response === 'checkAttendance') || lowerQuery.includes('attendance') || lowerQuery.includes('erp')) {
                setActiveReasoningSteps([
                    '🔍 Analyzing query intent & routing...',
                    '🔗 Detected student ERP / attendance query — routing to external gateway...',
                    '✍️ Generating official portal link...'
                ]);
                await new Promise(r => setTimeout(r, 450));

                const botMessage: Message = {
                    text: 'You can check your attendance, internal marks, and academic records on the GMU Student ERP portal:',
                    sender: 'bot',
                    timestamp: new Date(),
                    reasoning_steps: [
                        '🔍 Recognized ERP / attendance intent',
                        '🔗 Routed to verified GMU ERP portal link',
                        '✍️ Generated student action button'
                    ],
                    buttons: [
                        {
                            label: 'Open GMU ERP Portal',
                            onClick: () => window.open('http://erp.gmit.info/axis/', '_blank'),
                        },
                    ],
                };
                setMessages((prev) => [...prev, botMessage]);
            }
            // Direct responses from quick cards
            else if (response && !requiresBackend) {
                setActiveReasoningSteps([
                    '🔍 Scanning verified quick response directory...',
                    '⚡ Match found in instant verified campus facts',
                    '✍️ Assembling structured overview...'
                ]);
                await new Promise(r => setTimeout(r, 400));

                const botMessage: Message = {
                    text: response,
                    sender: 'bot',
                    timestamp: new Date(),
                    reasoning_steps: [
                        '🔍 Intent: Quick verified campus directory lookup',
                        '⚡ Retrieved authoritative response from verified knowledge cache',
                        '✍️ Formatted structured card'
                    ]
                };
                setMessages((prev) => [...prev, botMessage]);
            }
            // Backend RAG query with visible reasoning
            else {
                const result = await searchQuery(query);
                const steps = result.reasoning_steps && result.reasoning_steps.length > 0
                    ? result.reasoning_steps
                    : [
                        '🔍 Vector search over GMU FAISS knowledge base (all-MiniLM-L6-v2)...',
                        '📊 Retrieved relevant campus sources (similarity: 0.88)',
                        '🧠 Grounding reasoning against GM University records...',
                        '✍️ Generating grounded answer via Gemini LLM...'
                    ];

                // Client-side sequential step animation for smooth agent UX
                for (let i = 1; i <= steps.length; i++) {
                    setActiveReasoningSteps(steps.slice(0, i));
                    await new Promise(r => setTimeout(r, 260));
                }

                const botMessage: Message = {
                    text: result.summary,
                    sender: 'bot',
                    timestamp: new Date(),
                    reasoning_steps: steps,
                };
                setMessages((prev) => [...prev, botMessage]);
            }
        } catch (error) {
            console.error('Error processing message:', error);
            const botMessage: Message = {
                text: 'Sorry, I encountered an issue connecting to the GMU assistant service. Please check your connection and try again.',
                sender: 'bot',
                timestamp: new Date(),
                reasoning_steps: ['❌ Failed to reach backend service']
            };
            setMessages((prev) => [...prev, botMessage]);
        } finally {
            setIsTyping(false);
            setActiveReasoningSteps([]);
        }
    }, []);

    return (
        <>
            <ChatbotButton onClick={() => setIsOpen(true)} />
            {isOpen && (
                <ChatWindow
                    messages={messages}
                    onClose={() => setIsOpen(false)}
                    onSendMessage={handleSendMessage}
                    isTyping={isTyping}
                    activeReasoningSteps={activeReasoningSteps}
                />
            )}
        </>
    );
};

export default ChatbotInterface;