import React, { createContext, useState, useEffect, useContext, useCallback, useMemo } from 'react';
import { AuthUser, HistoryItem, ChatMessage } from './types';

// ====== AUTH CONTEXT ======

interface AuthContextType {
  user: AuthUser | null;
  login: (user: AuthUser) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  login: () => {},
  logout: () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const storedUser = localStorage.getItem('mirova-user');
      return storedUser ? JSON.parse(storedUser) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('mirova-user', JSON.stringify(user));
    } else {
      localStorage.removeItem('mirova-user');
    }
  }, [user]);

  const login = useCallback((userData: AuthUser) => setUser(userData), []);
  const logout = useCallback(() => setUser(null), []);
  
  const value = useMemo(() => ({ user, login, logout }), [user, login, logout]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// ====== CHAT CONTEXT ======

interface ChatContextType {
    messages: ChatMessage[];
    setMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
}

export const ChatContext = createContext<ChatContextType>({
    messages: [],
    setMessages: () => {},
});

export const ChatProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const value = useMemo(() => ({ messages, setMessages }), [messages]);
    return (
        <ChatContext.Provider value={value}>
            {children}
        </ChatContext.Provider>
    );
};

// ====== IMAGE CONTEXT ======
interface ImageContextType {
    prompt: string; setPrompt: (s: string) => void;
    style: string; setStyle: (s: string) => void;
    resolution: '1:1' | '16:9' | '9:16' | '4:3' | '3:4'; setResolution: (r: '1:1' | '16:9' | '9:16' | '4:3' | '3:4') => void;
    sourceImages: {data: string, mimeType: string}[]; setSourceImages: React.Dispatch<React.SetStateAction<{data: string, mimeType: string}[]>>;
    generatedImage: string | null; setGeneratedImage: (s: string | null) => void;
}

export const ImageContext = createContext<ImageContextType>({} as ImageContextType);

export const ImageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [prompt, setPrompt] = useState('');
    const [style, setStyle] = useState('Realistic');
    const [resolution, setResolution] = useState<'1:1' | '16:9' | '9:16' | '4:3' | '3:4'>('1:1');
    const [sourceImages, setSourceImages] = useState<{data: string, mimeType: string}[]>([]);
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    
    const value = useMemo(() => ({ prompt, setPrompt, style, setStyle, resolution, setResolution, sourceImages, setSourceImages, generatedImage, setGeneratedImage }), [prompt, style, resolution, sourceImages, generatedImage]);

    return (
        <ImageContext.Provider value={value}>
            {children}
        </ImageContext.Provider>
    );
};


// ====== MIROVA CODER CONTEXT ======
interface CoderContextType {
    prompt: string; setPrompt: (s: string) => void;
    result: string; setResult: (s: string) => void;
    language: string; setLanguage: (s: string) => void;
}
export const CoderContext = createContext<CoderContextType>({} as CoderContextType);
export const CoderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [prompt, setPrompt] = useState('');
    const [result, setResult] = useState('');
    const [language, setLanguage] = useState('JavaScript');
    const value = useMemo(() => ({ prompt, setPrompt, result, setResult, language, setLanguage }), [prompt, result, language]);
    return (
        <CoderContext.Provider value={value}>
            {children}
        </CoderContext.Provider>
    );
};

// ====== STT CONTEXT ======
interface SttContextType {
    transcription: string; setTranscription: (s: string) => void;
}
export const SttContext = createContext<SttContextType>({} as SttContextType);
export const SttProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [transcription, setTranscription] = useState('');
    const value = useMemo(() => ({ transcription, setTranscription }), [transcription]);
    return (
        <SttContext.Provider value={value}>
            {children}
        </SttContext.Provider>
    );
};

// ====== HISTORY CONTEXT ======

interface HistoryContextType {
    history: HistoryItem[];
    addHistoryItem: (item: Omit<HistoryItem, 'id' | 'timestamp'>) => void;
    clearHistory: () => void;
}

export const HistoryContext = createContext<HistoryContextType>({
    history: [],
    addHistoryItem: () => {},
    clearHistory: () => {},
});

export const HistoryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { user } = useContext(AuthContext);
    const [history, setHistory] = useState<HistoryItem[]>([]);

    // Effect to load history when user changes
    useEffect(() => {
        if (user?.email) {
            try {
                const storedHistory = localStorage.getItem(`mirova-history-${user.email}`);
                setHistory(storedHistory ? JSON.parse(storedHistory) : []);
            } catch {
                setHistory([]);
            }
        } else {
            // No user, clear history
            setHistory([]);
        }
    }, [user]);

    // Effect to save history when it changes for the current user
    useEffect(() => {
        if (user?.email) {
            localStorage.setItem(`mirova-history-${user.email}`, JSON.stringify(history));
        }
    }, [history, user]);

    const addHistoryItem = useCallback((item: Omit<HistoryItem, 'id' | 'timestamp'>) => {
        const newItem: HistoryItem = {
            ...item,
            id: Date.now().toString(),
            timestamp: new Date().toISOString(),
        };
        setHistory(prev => [newItem, ...prev]);
    }, []);
    
    const clearHistory = useCallback(() => {
        setHistory([]);
    }, []);

    const value = useMemo(() => ({ history, addHistoryItem, clearHistory }), [history, addHistoryItem, clearHistory]);

    return (
        <HistoryContext.Provider value={value}>
            {children}
        </HistoryContext.Provider>
    );
};
