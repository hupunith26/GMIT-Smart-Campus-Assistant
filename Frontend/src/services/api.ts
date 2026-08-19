const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:5000';

interface BackendResponse {
    generated_response: string;
    reasoning_steps?: string[];
    error?: string;
}

// --- Search / RAG with Visible Reasoning ---
export const searchQuery = async (query: string): Promise<{ summary: string; results: string[]; reasoning_steps?: string[] }> => {
    try {
        const response = await fetch(`${API_BASE}/search`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ query }),
        });
        const data: BackendResponse = await response.json();
        if (response.ok && data.generated_response) {
            return {
                summary: data.generated_response,
                results: [],
                reasoning_steps: data.reasoning_steps || []
            };
        } else {
            return { summary: data.error || 'Sorry, I couldn\'t process that. Can you try again?', results: [] };
        }
    } catch (error) {
        console.error('Error fetching response from Flask backend:', error);
        throw new Error('Failed to fetch response from the server.');
    }
};

// --- Feedback (👍 / 👎) ---
export const submitFeedback = async (
    query: string,
    response: string,
    rating: 'up' | 'down',
    comment?: string
): Promise<void> => {
    try {
        await fetch(`${API_BASE}/feedback`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ query, response, rating, comment }),
        });
    } catch (error) {
        console.error('Error submitting feedback:', error);
    }
};

// --- Timetable ---
export interface TimetableEntry {
    id: number;
    day: string;
    time_slot: string;
    subject: string;
    faculty: string;
    room: string;
    period_num: number;
}

export const getTimetable = async (day?: string): Promise<TimetableEntry[]> => {
    try {
        const url = day ? `${API_BASE}/timetable?day=${encodeURIComponent(day)}` : `${API_BASE}/timetable`;
        const response = await fetch(url);
        const data = await response.json();
        return data.timetable || [];
    } catch (error) {
        console.error('Error fetching timetable:', error);
        return [];
    }
};

export const getNextClass = async (day?: string): Promise<any> => {
    try {
        const response = await fetch(`${API_BASE}/timetable/next-class`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ day: day || '' }),
        });
        return await response.json();
    } catch (error) {
        console.error('Error fetching next class:', error);
        return null;
    }
};

// --- Complaints ---
export interface Complaint {
    id: number;
    ticket_id: string;
    facility_type: string;
    description: string;
    ai_category: string;
    ai_urgency: string;
    status: string;
    created_at: string;
}

export interface ComplaintCreateResponse {
    status: string;
    ticket_id: string;
    facility_type: string;
    description: string;
    ai_category: string;
    ai_urgency: string;
    complaint_status: string;
    created_at: string;
    message: string;
}

export const createComplaint = async (facility_type: string, description: string): Promise<ComplaintCreateResponse> => {
    const response = await fetch(`${API_BASE}/complaints`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ facility_type, description }),
    });
    if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || 'Failed to submit complaint');
    }
    return await response.json();
};

export const getComplaints = async (): Promise<Complaint[]> => {
    try {
        const response = await fetch(`${API_BASE}/complaints`);
        const data = await response.json();
        return data.complaints || [];
    } catch (error) {
        console.error('Error fetching complaints:', error);
        return [];
    }
};

// --- Feature 2: Analytics Dashboard ---
export interface AnalyticsData {
    status: string;
    total_queries: number;
    total_complaints: number;
    resolved_complaints: number;
    satisfaction_rate: number;
    avg_confidence_score: string;
    avg_response_time_ms: number;
    complaints_by_category: { category: string; count: number }[];
    complaints_by_urgency: { urgency: string; count: number; color: string }[];
    top_questions: { query: string; count: number }[];
    queries_over_time: { hour: string; count: number }[];
    feedback_summary: { positive: number; negative: number; total: number };
}

export const getAnalytics = async (): Promise<AnalyticsData | null> => {
    try {
        const response = await fetch(`${API_BASE}/analytics`);
        if (!response.ok) return null;
        return await response.json();
    } catch (error) {
        console.error('Error fetching analytics:', error);
        return null;
    }
};

// --- Feature 3: Document Intelligence ---
export interface SampleDoc {
    id: string;
    title: string;
    category: string;
    date: string;
    filename: string;
    description: string;
}

export interface DocumentQAResponse {
    status: string;
    doc_name: string;
    word_count: number;
    question: string;
    answer: string;
    reasoning_steps: string[];
    error?: string;
}

export const getSampleDocs = async (): Promise<SampleDoc[]> => {
    try {
        const response = await fetch(`${API_BASE}/sample-docs`);
        const data = await response.json();
        return data.sample_docs || [];
    } catch (error) {
        console.error('Error fetching sample docs:', error);
        return [];
    }
};

export const queryDocumentQA = async (formData: FormData): Promise<DocumentQAResponse> => {
    try {
        const response = await fetch(`${API_BASE}/document-qa`, {
            method: 'POST',
            body: formData,
        });
        return await response.json();
    } catch (error: any) {
        console.error('Error querying document QA:', error);
        return {
            status: 'error',
            doc_name: 'Document',
            word_count: 0,
            question: '',
            answer: 'Failed to process document query. Please check server connection.',
            reasoning_steps: ['❌ Server connection error'],
            error: error.message
        };
    }
};