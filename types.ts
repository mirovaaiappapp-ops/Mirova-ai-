export enum Theme {
  Light = 'light',
  Dark = 'dark',
}

export enum Feature {
  Chat = 'Chat',
  Image = 'Image',
  MirovaCoder = 'Mirova Coder',
  STT = 'STT',
  History = 'History',
  About = 'About',
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  images?: string[]; // array of base64 strings
  audio?: string; // base64 audio string
}

export interface AuthUser {
  firstName: string;
  lastName: string;
  email: string;
}

export interface ImageHistoryPayload {
    style: string;
    aspectRatio: '1:1' | '16:9' | '9:16' | '4:3' | '3:4';
    sourceImages: {data: string, mimeType: string}[];
}

export interface CoderHistoryPayload {
    language: string;
}

export interface HistoryItem {
    id:string;
    feature: Feature;
    prompt: string; // Main user input (e.g., image prompt, app idea, stt file name)
    messages?: ChatMessage[]; // For Chat
    imagePayload?: ImageHistoryPayload; // For Image
    coderPayload?: CoderHistoryPayload; // For Mirova Coder
    result: {
        text?: string; // For Chat, MirovaCoder, STT
        imageUrl?: string; // For Image
    };
    timestamp: string;
}
