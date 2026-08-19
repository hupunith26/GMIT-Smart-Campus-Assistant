// src/components/ChatWindow.tsx
import React, { useState, useEffect, useRef } from 'react';
import { Send, X, Mic, MicOff, Maximize, Minimize, Sparkles, ThumbsUp, ThumbsDown, ChevronDown, ChevronUp, Cpu, CheckCircle2, Loader2 } from 'lucide-react';
import FunctionBoxes from './FunctionBoxes';
import { submitFeedback } from '../services/api';

export interface Message {
    text: string;
    sender: 'user' | 'bot';
    timestamp: Date;
    reasoning_steps?: string[];
    buttons?: { label: string; onClick: () => void }[];
}

interface ChatWindowProps {
    messages: Message[];
    onClose: () => void;
    onSendMessage: (query: string, response?: string, requiresBackend?: boolean) => void;
    isTyping: boolean;
    activeReasoningSteps?: string[];
}

const QUICK_CHIPS = [
    { label: '📚 Central Library', query: 'tell me about the library' },
    { label: '🏆 Placement Stats', query: 'tell me about placements at gmu' },
    { label: '⏰ My Next Class', query: 'what is my schedule today' },
    { label: '🏛️ University Leadership', query: 'who is the chancellor of gmu' },
    { label: '🚌 Bus Routes', query: 'how many bus routes does gmu have' },
];

const ChatWindow: React.FC<ChatWindowProps> = ({ messages, onClose, onSendMessage, isTyping, activeReasoningSteps = [] }) => {
    const [input, setInput] = useState('');
    const [isRecording, setIsRecording] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [feedbackState, setFeedbackState] = useState<Record<number, 'up' | 'down'>>({});
    const [expandedThoughts, setExpandedThoughts] = useState<Record<number, boolean>>({});
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const recognitionRef = useRef<SpeechRecognition | null>(null);

    const scrollToBottom = () => {
        setTimeout(() => {
            if (messagesEndRef.current) {
                messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
            } else if (scrollContainerRef.current) {
                scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
            }
        }, 60);
    };

    useEffect(() => { scrollToBottom(); }, [messages, isTyping, activeReasoningSteps]);

    useEffect(() => {
        if ('webkitSpeechRecognition' in window) {
            recognitionRef.current = new webkitSpeechRecognition();
            recognitionRef.current.continuous = false;
            recognitionRef.current.interimResults = false;
            recognitionRef.current.lang = 'en-US';
            recognitionRef.current.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                setInput(transcript);
                setIsRecording(false);
            };
            recognitionRef.current.onerror = () => setIsRecording(false);
            recognitionRef.current.onend = () => setIsRecording(false);
        }
        return () => { recognitionRef.current?.stop(); };
    }, []);

    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && isFullscreen) {
                setIsFullscreen(false);
                scrollToBottom();
            }
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [isFullscreen]);

    const handleSend = () => {
        if (input.trim()) {
            onSendMessage(input);
            setInput('');
            scrollToBottom();
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && input.trim()) handleSend();
    };

    const toggleRecording = () => {
        if (!('webkitSpeechRecognition' in window)) {
            onSendMessage('Speech recognition is not supported in this browser.');
            return;
        }
        if (isRecording) recognitionRef.current?.stop();
        else { setIsRecording(true); recognitionRef.current?.start(); }
    };

    const handleFeedback = async (messageIdx: number, rating: 'up' | 'down') => {
        if (feedbackState[messageIdx]) return;
        setFeedbackState(prev => ({ ...prev, [messageIdx]: rating }));

        let userQuery = '';
        for (let i = messageIdx - 1; i >= 0; i--) {
            if (messages[i].sender === 'user') {
                userQuery = messages[i].text;
                break;
            }
        }
        await submitFeedback(userQuery, messages[messageIdx].text, rating);
    };

    const toggleThoughts = (idx: number) => {
        setExpandedThoughts(prev => ({
            ...prev,
            [idx]: prev[idx] !== undefined ? !prev[idx] : false
        }));
    };

    const formatTimestamp = (date: Date) => date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    return (
        <div className={`fixed z-50 flex flex-col transition-all duration-300 shadow-2xl overflow-hidden border border-teal-500/30 backdrop-blur-2xl bg-slate-950/95 text-slate-100 ${
            isFullscreen
                ? 'inset-0 w-screen h-screen rounded-none'
                : 'bottom-20 right-4 w-[23rem] sm:w-[27rem] h-[35rem] rounded-3xl'
        }`}>
            {/* Header with Genie Avatar */}
            <div className="bg-gradient-to-r from-teal-900/90 via-slate-900/90 to-slate-900/90 border-b border-teal-500/20 p-3.5 flex items-center justify-between sticky top-0 z-20 backdrop-blur-md">
                <div className="flex items-center space-x-3">
                    <div className="relative flex items-center justify-center">
                        <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-teal-500 via-emerald-400 to-teal-200 flex items-center justify-center shadow-lg shadow-teal-500/30 text-slate-950 font-bold">
                            <Sparkles size={20} className="animate-pulse" />
                        </div>
                        <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 border-2 border-slate-950 rounded-full"></span>
                    </div>
                    <div>
                        <div className="flex items-center gap-1.5">
                            <h2 className="text-sm font-bold text-white tracking-wide font-display">GMU Genie</h2>
                            <span className="px-1.5 py-0.2 text-[9px] font-semibold bg-teal-500/20 text-teal-300 border border-teal-500/30 rounded-full">Reasoning AI</span>
                        </div>
                        <p className="text-[11px] text-teal-200/80">GM University · Davanagere</p>
                    </div>
                </div>

                <div className="flex items-center gap-1.5">
                    <button
                        onClick={() => setIsFullscreen(p => !p)}
                        className="text-slate-400 hover:text-white p-1.5 rounded-xl hover:bg-slate-800/80 transition-colors"
                        title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
                        aria-label="Toggle Fullscreen"
                    >
                        {isFullscreen ? <Minimize size={16} /> : <Maximize size={16} />}
                    </button>
                    <button
                        onClick={onClose}
                        className="text-slate-400 hover:text-white p-1.5 rounded-xl hover:bg-slate-800/80 transition-colors"
                        title="Close chat"
                        aria-label="Close chat"
                    >
                        <X size={16} />
                    </button>
                </div>
            </div>

            {/* Scrollable Chat Area */}
            <div ref={scrollContainerRef} className="flex-1 overflow-y-auto custom-scrollbar p-3.5 space-y-3.5 bg-slate-950/60" style={{ minHeight: '0' }}>
                {/* Quick Action Tiles */}
                <FunctionBoxes onSelect={onSendMessage} />

                {/* Quick Reply Suggestion Chips */}
                <div className="pt-1">
                    <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2">Suggested Inquiries</p>
                    <div className="flex flex-wrap gap-1.5">
                        {QUICK_CHIPS.map((chip, i) => (
                            <button
                                key={i}
                                onClick={() => onSendMessage(chip.query)}
                                className="px-2.5 py-1 text-xs bg-slate-900/80 hover:bg-teal-950/60 hover:text-teal-200 text-slate-300 border border-slate-800 hover:border-teal-500/40 rounded-full transition-all duration-150 transform hover:scale-[1.03] shadow-sm"
                            >
                                {chip.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Conversation Stream */}
                <div className="space-y-3 pt-2">
                    {messages.map((message, index) => {
                        const isExpanded = expandedThoughts[index] ?? true;
                        const hasThoughts = message.reasoning_steps && message.reasoning_steps.length > 0;

                        return (
                            <div
                                key={index}
                                className={`flex flex-col ${message.sender === 'user' ? 'items-end' : 'items-start'} animate-fade-in`}
                            >
                                <div className="max-w-[90%] sm:max-w-[85%]">
                                    {/* Collapsible Visible Reasoning Block (Feature 1) */}
                                    {hasThoughts && message.sender === 'bot' && (
                                        <div className="mb-2 bg-slate-900/90 border border-teal-500/25 rounded-xl overflow-hidden backdrop-blur-md shadow-md text-left">
                                            <button
                                                onClick={() => toggleThoughts(index)}
                                                className="w-full px-3 py-1.5 bg-slate-950/60 flex items-center justify-between text-[11px] font-semibold text-teal-300 hover:text-teal-200 transition-colors"
                                            >
                                                <span className="flex items-center gap-1.5">
                                                    <Cpu size={13} className="text-teal-400" />
                                                    Agent Thought Process ({message.reasoning_steps!.length} steps)
                                                </span>
                                                {isExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                                            </button>

                                            {isExpanded && (
                                                <div className="p-2.5 space-y-1.5 text-[11px] bg-slate-950/40 border-t border-slate-800/80">
                                                    {message.reasoning_steps!.map((step, sIdx) => (
                                                        <div key={sIdx} className="flex items-start gap-1.5 text-slate-300">
                                                            <CheckCircle2 size={12} className="text-emerald-400 mt-0.5 flex-shrink-0" />
                                                            <span className="leading-snug">{step}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    {/* Message Text Bubble */}
                                    <div className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                                        message.sender === 'user'
                                            ? 'bg-gradient-to-r from-teal-600 to-teal-500 text-white rounded-br-none shadow-lg shadow-teal-900/40 font-medium'
                                            : 'bg-slate-900/95 text-slate-100 rounded-bl-none border border-slate-800/90 shadow-md'
                                    }`}>
                                        <p className="whitespace-pre-wrap">{message.text}</p>
                                        <span className={`text-[10px] mt-1.5 block ${message.sender === 'user' ? 'text-teal-100 text-right' : 'text-slate-400'}`}>
                                            {formatTimestamp(message.timestamp)}
                                        </span>
                                        {message.buttons && (
                                            <div className="mt-2.5 flex flex-wrap gap-2">
                                                {message.buttons.map((button, idx) => (
                                                    <button
                                                        key={idx}
                                                        onClick={button.onClick}
                                                        className="bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold px-3 py-1 rounded-full text-xs shadow-md transition-all transform hover:scale-105"
                                                    >
                                                        {button.label}
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    {/* Feedback buttons for assistant responses */}
                                    {message.sender === 'bot' && index > 0 && (
                                        <div className="flex items-center gap-1.5 mt-1 ml-1">
                                            <button
                                                onClick={() => handleFeedback(index, 'up')}
                                                className={`p-1 rounded-md transition-colors ${
                                                    feedbackState[index] === 'up'
                                                        ? 'text-emerald-400 bg-emerald-950/60 border border-emerald-500/40'
                                                        : 'text-slate-400 hover:text-emerald-400 hover:bg-slate-800'
                                                }`}
                                                title="Helpful response"
                                                disabled={!!feedbackState[index]}
                                            >
                                                <ThumbsUp size={12} />
                                            </button>
                                            <button
                                                onClick={() => handleFeedback(index, 'down')}
                                                className={`p-1 rounded-md transition-colors ${
                                                    feedbackState[index] === 'down'
                                                        ? 'text-rose-400 bg-rose-950/60 border border-rose-500/40'
                                                        : 'text-slate-400 hover:text-rose-400 hover:bg-slate-800'
                                                }`}
                                                title="Not helpful"
                                                disabled={!!feedbackState[index]}
                                            >
                                                <ThumbsDown size={12} />
                                            </button>
                                            {feedbackState[index] && (
                                                <span className="text-[10px] text-teal-400 ml-1 font-medium">Feedback recorded</span>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}

                    {/* Live Agent Reasoning Ticker (Active while thinking) */}
                    {isTyping && (
                        <div className="flex flex-col items-start animate-fade-in max-w-[90%]">
                            {activeReasoningSteps.length > 0 ? (
                                <div className="w-full bg-slate-900/90 border border-teal-500/30 p-3 rounded-2xl rounded-bl-none shadow-md backdrop-blur-md mb-2">
                                    <div className="flex items-center gap-2 mb-2 text-xs font-bold text-teal-300">
                                        <Loader2 size={13} className="animate-spin text-teal-400" />
                                        <span>Agent Reasoning in Progress...</span>
                                    </div>
                                    <div className="space-y-1.5 text-[11px] text-slate-300">
                                        {activeReasoningSteps.map((step, idx) => (
                                            <div key={idx} className="flex items-start gap-1.5 animate-fade-in">
                                                {idx === activeReasoningSteps.length - 1 ? (
                                                    <span className="w-2 h-2 rounded-full bg-teal-400 animate-ping mt-1 flex-shrink-0"></span>
                                                ) : (
                                                    <CheckCircle2 size={12} className="text-emerald-400 mt-0.5 flex-shrink-0" />
                                                )}
                                                <span className={idx === activeReasoningSteps.length - 1 ? 'font-semibold text-teal-200' : 'text-slate-400'}>
                                                    {step}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                <div className="bg-slate-900/90 border border-slate-800/90 px-4 py-3 rounded-2xl rounded-bl-none flex items-center space-x-1.5 shadow-md">
                                    <div className="w-2 h-2 rounded-full bg-teal-400 animate-dot-bounce" style={{ animationDelay: '0s' }}></div>
                                    <div className="w-2 h-2 rounded-full bg-teal-400 animate-dot-bounce" style={{ animationDelay: '0.2s' }}></div>
                                    <div className="w-2 h-2 rounded-full bg-teal-400 animate-dot-bounce" style={{ animationDelay: '0.4s' }}></div>
                                    <span className="ml-2 text-[11px] text-slate-400 font-medium">GMU Genie is reasoning...</span>
                                </div>
                            )}
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
            </div>

            {/* Input Bar */}
            <div className="p-3 border-t border-slate-800/90 bg-slate-950/95 flex items-center gap-2 sticky bottom-0 z-20 backdrop-blur-md">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ask GMU Genie anything..."
                    className="flex-1 px-4 py-2.5 text-xs sm:text-sm bg-slate-900/90 text-white placeholder-slate-400 rounded-full border border-slate-800 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all"
                />
                <button
                    onClick={toggleRecording}
                    className={`p-2.5 rounded-full transition-all ${
                        isRecording
                            ? 'bg-rose-500 text-white animate-pulse shadow-lg shadow-rose-500/40'
                            : 'bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
                    }`}
                    title="Voice input"
                    aria-label="Voice input"
                >
                    {isRecording ? <MicOff size={16} /> : <Mic size={16} />}
                </button>
                <button
                    onClick={handleSend}
                    className="bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-slate-950 font-bold p-2.5 rounded-full shadow-lg shadow-teal-500/25 transition-all transform hover:scale-105 active:scale-95"
                    title="Send message"
                    aria-label="Send message"
                >
                    <Send size={16} />
                </button>
            </div>
        </div>
    );
};

export default ChatWindow;