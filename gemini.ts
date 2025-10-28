import { GoogleGenAI, GenerateContentResponse, Modality, Chat } from "@google/genai";
import { ChatMessage } from "./types";

// ====== AI INITIALIZATION ======

let ai: GoogleGenAI | null = null;
export let aiInitializationError: Error | null = null;

try {
  // Guard against ReferenceError in browser environments where `process` is not defined.
  const apiKey = (typeof process !== 'undefined' && process.env) ? process.env.API_KEY : undefined;
  if (!apiKey) {
    throw new Error("API Key is not configured. Please ensure the environment variables are set correctly.");
  }
  ai = new GoogleGenAI({ apiKey });
} catch (e) {
  aiInitializationError = e instanceof Error ? e : new Error('An unknown error occurred during AI initialization.');
  console.error("MIROVA AI could not be initialized:", aiInitializationError);
}

const getAi = (): GoogleGenAI => {
    if (aiInitializationError) throw aiInitializationError;
    if (!ai) throw new Error("AI not initialized. API_KEY might be missing.");
    return ai;
}

// ====== HELPERS ======

export const getVikasAge = (): number => {
    const birthday = new Date('2011-01-23');
    const today = new Date();
    let age = today.getFullYear() - birthday.getFullYear();
    const m = today.getMonth() - birthday.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthday.getDate())) {
        age--;
    }
    return age;
};

// ====== FILE UTILITIES ======

export const fileToBase64 = (file: File): Promise<{ data: string, mimeType: string }> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
            const result = reader.result as string;
            const mimeType = result.split(':')[1].split(';')[0];
            const base64Data = result.split(',')[1];
            resolve({ data: base64Data, mimeType });
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
};


// ====== API FUNCTIONS ======

let chatInstance: Chat | null = null;

export const getChatResponse = async (messages: ChatMessage[]): Promise<GenerateContentResponse> => {
    const localAi = getAi();
    if (!chatInstance) {
        chatInstance = localAi.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: 'You are MIROVA, a smart, creative, and conversational AI assistant. Be helpful and friendly.',
            },
        });
    }

    const lastMessage = messages[messages.length - 1];
    if (lastMessage.images && lastMessage.images.length > 0) {
        // This is a simplified approach. A more robust solution would manage history manually.
        const imageParts = lastMessage.images.map(imgBase64 => ({
            inlineData: {
                mimeType: 'image/jpeg', // Assuming jpeg, could be improved to detect mime type
                data: imgBase64,
            },
        }));

        const textPart = { text: lastMessage.text };
        
        return await localAi.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: [...imageParts, textPart] },
        });
    }

    return await chatInstance.sendMessage({ message: lastMessage.text });
};

export const getDeveloperInfoResponse = async (): Promise<ChatMessage> => {
    const age = getVikasAge();
    const replyText = `I was developed by G. Vikas, a ${age}-year-old child.`;
    let audio: string | undefined;
    try {
        audio = await getSpeech(replyText, 'Kore');
    } catch (e) {
        console.error("Speech generation for dev info failed:", e);
    }

    const reply: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: replyText,
        audio: audio
    };
    return reply;
};


export const getImage = async (prompt: string, style: string, aspectRatio: '1:1' | '16:9' | '9:16' | '4:3' | '3:4') => {
    const localAi = getAi();
    const fullPrompt = `${prompt}, ${style} style`;
    const response = await localAi.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: fullPrompt,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: aspectRatio,
        },
    });

    const base64ImageBytes = response.generatedImages[0]?.image?.imageBytes;
    if (base64ImageBytes) {
        return base64ImageBytes;
    }
    
    throw new Error("No image generated in response.");
};


export const editImage = async (prompt: string, images: {data: string, mimeType: string}[], aspectRatio: string) => {
    const localAi = getAi();
    const imageParts = images.map(image => ({
        inlineData: {
            data: image.data,
            mimeType: image.mimeType,
        }
    }));
    
    const fullPrompt = `${prompt}\n\nIMPORTANT: The final generated image must have a strict aspect ratio of ${aspectRatio}.`;

    const response = await localAi.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          ...imageParts,
          {
            text: fullPrompt,
          },
        ],
      },
      config: {
          responseModalities: [Modality.IMAGE],
      },
    });
    
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return part.inlineData.data;
      }
    }
    throw new Error("No image generated in response.");
}

export const generateCode = async (prompt: string, language: string) => {
    const localAi = getAi();
    const response = await localAi.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Based on the user's idea: "${prompt}", generate a complete, production-ready code snippet in ${language}. The code should be well-documented. Respond ONLY with the raw code for the requested language inside a single markdown code block. Do not include any explanatory text before or after the code block.`,
    });
    return response.text;
};

export const getSpeech = async (text: string, voice: string) => {
    const localAi = getAi();
    const response = await localAi.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text: `Say this with a natural, friendly tone: ${text}` }] }],
        config: {
            responseModalities: [Modality.AUDIO],
            speechConfig: {
                voiceConfig: {
                    prebuiltVoiceConfig: { voiceName: voice },
                },
            },
        },
    });
    return response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
};

// Transcribe audio stream.
export const transcribeAudioStream = async (audioChunks: { data: string, mimeType: string }[], languageMode: 'auto' | 'english' = 'english'): Promise<AsyncGenerator<GenerateContentResponse>> => {
    const localAi = getAi();
    const audioParts = audioChunks.map(chunk => ({
        inlineData: {
            mimeType: chunk.mimeType,
            data: chunk.data,
        },
    }));

    const promptText = languageMode === 'auto'
        ? `You are an expert transcription service. Transcribe the following audio recording, automatically detecting the language spoken. Provide a precise and accurate transcription in the original language.`
        : `You are an expert transcription service. Transcribe the following audio recording. The language spoken is English. Provide a precise and accurate transcription.`;

    const contents = {
        parts: [
            { text: promptText },
            ...audioParts,
        ],
    };

    const stream = await localAi.models.generateContentStream({
        model: 'gemini-2.5-pro',
        contents,
    });

    return stream;
};

// Transcribe a single audio chunk, hardcoded to English.
export const transcribeSpeech = async (audioChunk: { data: string, mimeType: string }): Promise<string> => {
    const localAi = getAi();
    const audioPart = {
        inlineData: {
            mimeType: audioChunk.mimeType,
            data: audioChunk.data,
        },
    };

    const contents = {
        parts: [
            { text: `You are an English-only transcription service. Transcribe the provided audio. You must only output the English words you hear. Ignore all other languages. Respond ONLY with the transcribed text.` },
            audioPart,
        ],
    };

    const response = await localAi.models.generateContent({
        model: 'gemini-2.5-pro',
        contents,
    });

    return response.text;
};


// ====== AUDIO UTILITIES ======

// Base64 encode
export function encode(bytes: Uint8Array): string {
    let binary = '';
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
}


// Base64 decode
function decode(base64: string) {
    const binaryString = atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
}

// Raw PCM to AudioBuffer
async function decodeAudioData(
    data: Uint8Array,
    ctx: AudioContext,
    sampleRate: number,
    numChannels: number,
): Promise<AudioBuffer> {
    const dataInt16 = new Int16Array(data.buffer);
    const frameCount = dataInt16.length / numChannels;
    const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

    for (let channel = 0; channel < numChannels; channel++) {
        const channelData = buffer.getChannelData(channel);
        for (let i = 0; i < frameCount; i++) {
            channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
        }
    }
    return buffer;
}


let audioContext: AudioContext | null = null;
let currentSource: AudioBufferSourceNode | null = null;

export const playAudio = async (base64Audio: string, onEnded: () => void = () => {}) => {
    if (currentSource) {
        currentSource.onended = null; // Prevent old onEnded from firing
        currentSource.stop();
        currentSource.disconnect();
    }

    if (!audioContext) {
        audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    }
    const audioBuffer = await decodeAudioData(
        decode(base64Audio),
        audioContext,
        24000,
        1,
    );
    const source = audioContext.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(audioContext.destination);
    source.start();

    source.onended = () => {
        if (currentSource === source) {
            currentSource = null;
        }
        onEnded();
    };

    currentSource = source;
};

export const stopAudio = () => {
    if (currentSource) {
        currentSource.stop();
        // The onended event will fire, which will set currentSource to null and call the component's onEnded callback.
    }
};

// Helper to convert AudioBuffer to WAV Blob
export const bufferToWave = (abuffer: AudioBuffer): Blob => {
    const numOfChan = abuffer.numberOfChannels;
    const length = abuffer.length * numOfChan * 2 + 44;
    const buffer = new ArrayBuffer(length);
    const view = new DataView(buffer);
    const channels: Float32Array[] = [];
    let i, sample;
    let offset = 0;
    let pos = 0;
    
    for(i = 0; i < numOfChan; i++)
        channels.push(abuffer.getChannelData(i));
    
    // write WAVE header
    setUint32(0x46464952);                         // "RIFF"
    setUint32(length - 8);                         // file length - 8
    setUint32(0x45564157);                         // "WAVE"

    setUint32(0x20746d66);                         // "fmt " chunk
    setUint32(16);                                 // length = 16
    setUint16(1);                                  // PCM (uncompressed)
    setUint16(numOfChan);
    setUint32(abuffer.sampleRate);
    setUint32(abuffer.sampleRate * 2 * numOfChan); // avg. bytes/sec
    setUint16(numOfChan * 2);                      // block-align
    setUint16(16);                                 // 16-bit
    
    setUint32(0x61746164);                         // "data" - chunk
    setUint32(length - pos - 4);                   // chunk length
    
    // write interleaved data
    for(i = 0; i < abuffer.length; i++) {
        for(let ch = 0; ch < numOfChan; ch++) {
            sample = Math.max(-1, Math.min(1, channels[ch][i]));
            sample = (0.5 + sample < 0 ? sample * 32768 : sample * 32767) | 0;
            view.setInt16(pos, sample, true);
            pos += 2;
        }
    }
    
    return new Blob([view], { type: 'audio/wav' });

    function setUint16(data: number) {
        view.setUint16(pos, data, true);
        pos += 2;
    }

    function setUint32(data: number) {
        view.setUint32(pos, data, true);
        pos += 4;
    }
}
