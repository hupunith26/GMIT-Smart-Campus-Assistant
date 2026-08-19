// src/components/DocumentQA.tsx
import React, { useState, useEffect, useRef } from 'react';
import {
    FileText, Upload, Sparkles, Send, Loader2, CheckCircle2,
    FileCheck, ArrowRight, HelpCircle, BookOpen, AlertCircle, FileSearch, Trash2, Cpu
} from 'lucide-react';
import { getSampleDocs, queryDocumentQA, SampleDoc, DocumentQAResponse } from '../services/api';
import TiltCard from './TiltCard';

interface DocMessage {
    id: string;
    question: string;
    answer: string;
    reasoning_steps: string[];
    timestamp: Date;
}

const STARTER_PROMPTS = [
    'Summarize this document and its main purpose',
    'What are the important dates and deadlines mentioned?',
    'What are the eligibility criteria and scholarship slabs?',
    'Who are the official contacts or signing authorities?',
];

const DocumentQA: React.FC = () => {
    const [sampleDocs, setSampleDocs] = useState<SampleDoc[]>([]);
    const [selectedSample, setSelectedSample] = useState<SampleDoc | null>(null);
    const [uploadedFile, setUploadedFile] = useState<File | null>(null);
    const [question, setQuestion] = useState('');
    const [loading, setLoading] = useState(false);
    const [activeReasoning, setActiveReasoning] = useState<string[]>([]);
    const [docHistory, setDocHistory] = useState<DocMessage[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        getSampleDocs().then(docs => {
            setSampleDocs(docs);
            if (docs.length > 0) {
                // Auto-select the first official sample notice for instant demo readiness
                setSelectedSample(docs[0]);
            }
        });
    }, []);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setUploadedFile(file);
            setSelectedSample(null);
        }
    };

    const handleSelectSample = (sample: SampleDoc) => {
        setSelectedSample(sample);
        setUploadedFile(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const handleClearDoc = () => {
        setUploadedFile(null);
        setSelectedSample(null);
        setDocHistory([]);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const handleAskQuestion = async (promptQuery?: string) => {
        const queryText = promptQuery || question;
        if (!queryText.trim()) return;
        if (!uploadedFile && !selectedSample) {
            alert('Please select a sample document or upload a GMU circular.');
            return;
        }

        setLoading(true);
        setActiveReasoning(['📄 Ingesting document content & tokenizing...']);

        try {
            const formData = new FormData();
            formData.append('question', queryText.trim());

            if (selectedSample) {
                formData.append('sample_id', selectedSample.id);
            } else if (uploadedFile) {
                formData.append('file', uploadedFile);
            }

            // Client-side visual reasoning progression
            const simulatedSteps = [
                `📄 Ingested document: '${selectedSample?.filename || uploadedFile?.name}'`,
                '🔍 Analyzing semantic layout & locating target clauses...',
                '🧠 Grounding reasoning strictly in provided document text...',
                '✍️ Generating grounded answer via Gemini Multimodal LLM...'
            ];

            for (let i = 1; i <= simulatedSteps.length; i++) {
                setActiveReasoning(simulatedSteps.slice(0, i));
                await new Promise(r => setTimeout(r, 200));
            }

            const res: DocumentQAResponse = await queryDocumentQA(formData);

            const newMsg: DocMessage = {
                id: Date.now().toString(),
                question: queryText,
                answer: res.answer || 'No answer generated.',
                reasoning_steps: res.reasoning_steps && res.reasoning_steps.length > 0 ? res.reasoning_steps : simulatedSteps,
                timestamp: new Date()
            };

            setDocHistory(prev => [newMsg, ...prev]);
            setQuestion('');
        } catch (error) {
            console.error('Doc QA error:', error);
        } finally {
            setLoading(false);
            setActiveReasoning([]);
        }
    };

    const activeDocName = selectedSample?.title || uploadedFile?.name || null;
    const activeDocCategory = selectedSample?.category || 'Custom Upload';

    return (
        <div className="max-w-5xl mx-auto animate-fade-up">
            {/* Header */}
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display flex items-center gap-2.5">
                        <FileSearch className="text-teal-400" size={28} />
                        Document Intelligence & Circular Q&A
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-400 mt-1">
                        Upload any GM University circular, notice, or admission brochure (PDF/Image) for on-the-fly grounded Q&A.
                    </p>
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-teal-500/30 text-xs text-teal-300">
                    <Sparkles size={13} />
                    <span>Multimodal Gemini Grounded</span>
                </div>
            </div>

            {/* Document Selection Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
                {/* 1. Quick Load Verified GMU Circulars */}
                <div className="lg:col-span-2 p-5 rounded-3xl bg-slate-900/70 border border-slate-800/90 backdrop-blur-xl shadow-xl">
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                            <BookOpen size={14} className="text-teal-400" />
                            1. Select Official GMU Sample Notice (One-Click Demo)
                        </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {sampleDocs.map((doc) => {
                            const isSelected = selectedSample?.id === doc.id;
                            return (
                                <button
                                    key={doc.id}
                                    onClick={() => handleSelectSample(doc)}
                                    className={`p-4 rounded-2xl border text-left transition-all duration-200 focus:outline-none ${
                                        isSelected
                                            ? 'bg-teal-950/50 border-teal-400 shadow-lg shadow-teal-500/20 ring-2 ring-teal-500/30'
                                            : 'bg-slate-950/60 border-slate-800 hover:border-teal-500/40 hover:bg-slate-900/80'
                                    }`}
                                >
                                    <div className="flex items-center justify-between mb-1.5">
                                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-teal-300 border border-slate-700">
                                            {doc.category}
                                        </span>
                                        <span className="text-[10px] text-slate-500 font-mono">{doc.date}</span>
                                    </div>
                                    <h4 className="text-xs sm:text-sm font-bold text-white font-display mb-1">{doc.title}</h4>
                                    <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">{doc.description}</p>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* 2. Custom Upload Box */}
                <div className="p-5 rounded-3xl bg-slate-900/70 border border-slate-800/90 backdrop-blur-xl shadow-xl flex flex-col justify-between">
                    <div>
                        <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-3 flex items-center gap-1.5">
                            <Upload size={14} className="text-indigo-400" />
                            2. Or Upload Notice
                        </span>

                        <input
                            ref={fileInputRef}
                            type="file"
                            accept=".pdf,.txt,.png,.jpg,.jpeg"
                            onChange={handleFileUpload}
                            className="hidden"
                            id="doc-upload-input"
                        />

                        <label
                            htmlFor="doc-upload-input"
                            className="w-full h-28 border-2 border-dashed border-slate-700 hover:border-teal-400 rounded-2xl flex flex-col items-center justify-center p-3 cursor-pointer bg-slate-950/40 hover:bg-teal-950/20 transition-all text-center group"
                        >
                            <Upload size={22} className="text-slate-400 group-hover:text-teal-400 mb-1 transition-colors" />
                            <span className="text-xs font-bold text-slate-200 group-hover:text-white">Click or Drop Document</span>
                            <span className="text-[10px] text-slate-500 mt-0.5">Supports PDF, Images, TXT</span>
                        </label>
                    </div>

                    {uploadedFile && (
                        <div className="mt-3 p-2.5 rounded-xl bg-teal-950/40 border border-teal-500/40 flex items-center justify-between text-xs">
                            <span className="text-teal-300 font-semibold truncate flex items-center gap-1.5">
                                <FileCheck size={14} /> {uploadedFile.name}
                            </span>
                            <button onClick={handleClearDoc} className="text-slate-400 hover:text-rose-400 p-1">
                                <Trash2 size={13} />
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Active Document Status Ribbon */}
            {activeDocName && (
                <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-teal-950/60 via-slate-900 to-slate-900 border border-teal-500/30 backdrop-blur-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg shadow-teal-950/30 animate-fade-in">
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-xl bg-teal-500/20 text-teal-300 border border-teal-500/30">
                            <FileText size={20} />
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <span className="text-xs font-extrabold text-white font-display">{activeDocName}</span>
                                <span className="text-[10px] font-bold px-2 py-0.2 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30">
                                    {activeDocCategory}
                                </span>
                            </div>
                            <p className="text-[11px] text-slate-400 mt-0.5">
                                Document ingested & ready for on-the-fly grounded Q&A
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Starter Suggestion Chips */}
            {activeDocName && (
                <div className="mb-4">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">Suggested Inquiries for this Document:</p>
                    <div className="flex flex-wrap gap-2">
                        {STARTER_PROMPTS.map((prompt, i) => (
                            <button
                                key={i}
                                onClick={() => handleAskQuestion(prompt)}
                                disabled={loading}
                                className="px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-900 hover:bg-teal-950/60 hover:text-teal-200 text-slate-300 border border-slate-800 hover:border-teal-500/40 transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-sm disabled:opacity-50"
                            >
                                💡 {prompt}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Document Question Input Box */}
            <div className="bg-slate-900/80 rounded-2xl border border-slate-800/90 p-3 mb-6 backdrop-blur-xl shadow-xl flex items-center gap-2">
                <input
                    type="text"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAskQuestion()}
                    placeholder={activeDocName ? `Ask anything about ${activeDocName}...` : 'Select or upload a document first...'}
                    disabled={!activeDocName || loading}
                    className="flex-1 px-4 py-3 bg-slate-950/80 text-white placeholder-slate-500 rounded-xl text-xs sm:text-sm border border-slate-800 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 transition-all disabled:cursor-not-allowed"
                />
                <button
                    onClick={() => handleAskQuestion()}
                    disabled={!activeDocName || !question.trim() || loading}
                    className="bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-slate-950 font-bold px-5 py-3 rounded-xl shadow-lg shadow-teal-500/25 transition-all transform hover:scale-105 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
                >
                    {loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                    <span className="hidden sm:inline text-xs">Query Document</span>
                </button>
            </div>

            {/* Live Agent Reasoning Ticker during Doc QA */}
            {loading && activeReasoning.length > 0 && (
                <div className="mb-6 p-4 rounded-2xl bg-slate-900/90 border border-teal-500/30 backdrop-blur-xl animate-fade-in">
                    <div className="flex items-center gap-2 text-xs font-bold text-teal-300 mb-2">
                        <Loader2 size={14} className="animate-spin text-teal-400" />
                        <span>Document Intelligence Reasoning...</span>
                    </div>
                    <div className="space-y-1.5 text-xs text-slate-300">
                        {activeReasoning.map((step, idx) => (
                            <div key={idx} className="flex items-start gap-1.5">
                                {idx === activeReasoning.length - 1 ? (
                                    <span className="w-2 h-2 rounded-full bg-teal-400 animate-ping mt-1 flex-shrink-0"></span>
                                ) : (
                                    <CheckCircle2 size={13} className="text-emerald-400 mt-0.5 flex-shrink-0" />
                                )}
                                <span className={idx === activeReasoning.length - 1 ? 'font-semibold text-teal-200' : 'text-slate-400'}>
                                    {step}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Answer Stream History */}
            <div className="space-y-4">
                {docHistory.map((item) => (
                    <div key={item.id} className="p-5 rounded-3xl bg-slate-900/70 border border-slate-800/90 backdrop-blur-xl shadow-xl animate-fade-in space-y-3">
                        <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                            <span className="text-xs font-bold text-teal-300 flex items-center gap-1.5 font-display">
                                ❓ Q: {item.question}
                            </span>
                            <span className="text-[10px] text-slate-500 font-mono">
                                {item.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                        </div>

                        {/* Reasoning summary */}
                        <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 text-[11px] space-y-1">
                            <span className="text-slate-400 font-bold flex items-center gap-1 mb-1">
                                <Cpu size={12} className="text-teal-400" /> Grounding Chain:
                            </span>
                            {item.reasoning_steps.map((st, sIdx) => (
                                <div key={sIdx} className="flex items-start gap-1.5 text-slate-300">
                                    <CheckCircle2 size={11} className="text-emerald-400 mt-0.5 flex-shrink-0" />
                                    <span>{st}</span>
                                </div>
                            ))}
                        </div>

                        {/* Answer text */}
                        <div className="p-4 rounded-2xl bg-slate-950/80 border border-teal-500/20 text-xs sm:text-sm text-slate-100 leading-relaxed font-normal whitespace-pre-wrap">
                            {item.answer}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DocumentQA;
