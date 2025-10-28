import React, { useState, useContext } from 'react';
import { Feature, Theme } from './types';
import { AuthContext } from './store';

// ====== ICONS ======

export const ChatIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
  </svg>
);

export const ImageIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
    <circle cx="8.5" cy="8.5" r="1.5"></circle>
    <polyline points="21 15 16 10 5 21"></polyline>
  </svg>
);

export const AppBuilderIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 0 2l-.15.08a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1 0-2l.15-.08a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>
    <circle cx="12" cy="12" r="3"></circle>
  </svg>
);

export const SttIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
    <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
    <line x1="12" y1="19" x2="12" y2="22"></line>
  </svg>
);

export const HistoryIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 4v6h6"></path>
        <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>
    </svg>
);

export const AboutIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="16" x2="12" y2="12"></line>
        <line x1="12" y1="8" x2="12.01" y2="8"></line>
    </svg>
);

export const UserIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
        <circle cx="12" cy="7" r="4"></circle>
    </svg>
);

export const GoogleIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path>
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
    </svg>
);

export const FacebookIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v7.028C18.343 21.128 22 16.991 22 12z"></path>
    </svg>
);

export const SunIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="5"></circle>
        <line x1="12" y1="1" x2="12" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="23"></line>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
        <line x1="1" y1="12" x2="3" y2="12"></line>
        <line x1="21" y1="12" x2="23" y2="12"></line>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
    </svg>
);

export const MoonIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
    </svg>
);

export const SwitchCameraIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 19H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5"/>
        <path d="M13 5h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5"/>
        <path d="m17 12-3-3 3-3"/>
        <path d="m7 12 3 3-3 3"/>
    </svg>
);

export const FlashIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
    </svg>
);

export const FlashOffIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="1" y1="1" x2="23" y2="23"></line>
        <path d="M12.87 12.87l-1.32.73-1.42 2.83 2.05 2.05.5-2.51.5-2.51h4.91l-1.29-1.29"></path>
        <path d="M13 2l-2.29 4.58L13 11h4l-3-6-2-3z"></path>
        <path d="M11 22l1.3-2.6"></path>
    </svg>
);

export const AttachIcon = ({ className }: { className?: string }) => (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>
);

export const ChatCameraIcon = ({ className }: { className?: string }) => (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>
);

export const SendIcon = ({ className }: { className?: string }) => (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
);

export const SpeakerIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
  </svg>
);

export const StopCircleIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <rect x="9" y="9" width="6" height="6"></rect>
  </svg>
);

export const CopyIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
    </svg>
);

export const DownloadIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
        <polyline points="7 10 12 15 17 10"></polyline>
        <line x1="12" y1="15" x2="12" y2="3"></line>
    </svg>
);

export const EditIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
    </svg>
);

export const CheckIcon = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
);


// ====== UI COMPONENTS ======

export const GlassCard: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className }) => (
    <div className={`bg-mirova-card-light/60 dark:bg-mirova-card-dark/60 backdrop-blur-xl rounded-2xl p-6 shadow-lg ring-1 ring-white/10 ${className}`}>
        {children}
    </div>
);

export const LoadingSpinner: React.FC<{ size?: 'sm' | 'md' }> = ({ size = 'md' }) => {
    const sizeClasses = size === 'sm' ? 'h-5 w-5 border-2' : 'h-16 w-16 border-t-4 border-b-4';
    const marginClass = size === 'md' ? 'my-8' : '';

    return (
        <div className={`flex justify-center items-center ${marginClass}`}>
            <div className={`animate-spin rounded-full border-purple-500 ${sizeClasses}`}></div>
        </div>
    );
};

export const Header: React.FC<{ theme: Theme; setTheme: (theme: Theme) => void }> = ({ theme, setTheme }) => {
    const { user, logout } = useContext(AuthContext);

    return (
        <header className="fixed top-0 left-0 right-0 z-20 bg-transparent backdrop-blur-md">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex-shrink-0">
                        <h1 className="text-2xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-400">MIROVA</h1>
                    </div>
                    <div className="flex items-center gap-4">
                        <button onClick={() => setTheme(theme === Theme.Light ? Theme.Dark : Theme.Light)} className="p-2 rounded-full hover:bg-white/10 transition-colors">
                            {theme === Theme.Light ? <MoonIcon className="w-5 h-5"/> : <SunIcon className="w-5 h-5"/>}
                        </button>
                        {user && (
                             <div className="flex items-center gap-3">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-white font-bold text-sm ring-2 ring-white/20">
                                        {user.firstName?.charAt(0).toUpperCase()}
                                    </div>
                                    <span className="text-sm font-semibold hidden sm:inline">{`${user.firstName} ${user.lastName}`}</span>
                                </div>
                                <button onClick={logout} className="px-3 py-1 bg-red-500 text-white text-sm font-semibold rounded-md hover:bg-red-600 transition-colors">Logout</button>
                             </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export const FloatingMenu: React.FC<{ activeFeature: Feature, setActiveFeature: (feature: Feature) => void }> = ({ activeFeature, setActiveFeature }) => {
    const features = [
        { name: Feature.Chat, icon: ChatIcon },
        { name: Feature.Image, icon: ImageIcon },
        { name: Feature.MirovaCoder, icon: AppBuilderIcon },
        { name: Feature.STT, icon: SttIcon },
        { name: Feature.History, icon: HistoryIcon },
        { name: Feature.About, icon: AboutIcon },
    ];

    return (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-20">
            <div className="flex items-center justify-center gap-2 bg-mirova-card-light/80 dark:bg-mirova-card-dark/80 backdrop-blur-lg rounded-full shadow-2xl p-2 ring-1 ring-white/10">
                {features.map(({ name, icon: Icon }) => (
                    <button
                        key={name}
                        onClick={() => setActiveFeature(name)}
                        className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full flex flex-col items-center justify-center transition-all duration-300 ${activeFeature === name ? 'bg-purple-600 text-white shadow-neon-purple' : 'text-gray-600 dark:text-gray-300 hover:bg-white/20'}`}
                        aria-label={name}
                    >
                        <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
                        <span className="text-[10px] mt-1">{name}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};


export const AuthInput: React.FC<{ icon: React.ReactNode, type: string, placeholder: string, value?: string, onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void, isInvalid?: boolean }> = ({ icon, type, placeholder, value, onChange, isInvalid }) => (
    <div className={`flex items-center bg-black/30 rounded-lg p-3 ring-1 ${isInvalid ? 'ring-red-500' : 'ring-white/20 focus-within:ring-cyan-400'}`}>
        <span className="text-white/60 mr-3">{icon}</span>
        <input 
            type={type} 
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            className="w-full bg-transparent text-white focus:outline-none"
        />
    </div>
);


const AnimatedMirovaLogo: React.FC = () => (
    <div className="relative w-64 h-72 flex items-center justify-center">
        <svg viewBox="0 0 250 288" className="w-full h-full">
            <defs>
                <linearGradient id="circuit-gradient" x1="0" y1="0.5" x2="1" y2="0.5">
                    <stop offset="0%" stopColor="#00F0FF" />
                    <stop offset="100%" stopColor="#C427FB" />
                </linearGradient>
                <filter id="neon-glow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="3.5" result="coloredBlur"/>
                    <feMerge>
                        <feMergeNode in="coloredBlur"/>
                        <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                </filter>
            </defs>

            <g className="opacity-0 animate-logo-fade-in" style={{ animationDuration: '1.2s' }}>
                <path d="M125 0L245.933 69.5V218.5L125 288L4.06701 218.5V69.5L125 0Z" fill="rgb(28, 22, 77)" fillOpacity="0.8"/>
            </g>
            
            <g filter="url(#neon-glow)" className="opacity-0 animate-logo-fade-in" style={{ animationDelay: '0.5s', animationDuration: '1.2s' }}>
                <path d="M96.4,85.3l-5.8,2.2c-2,0.8-3.9,1.8-5.6,3.1l-4.1,3.1l-4.7-3.6c-1.6-1.2-3.4-2.3-5.3-3.1l-5.6-2.3 c-2-0.8-3.9-1.8-5.6-3.1l-0.6-0.5l4.1-4.7c1.6-1.8,3.5-3.4,5.6-4.7l4.1-2.5l5.8,1.4c2,0.5,3.9,1.2,5.6,2.2l4.1,2.5l4.7-1.8 c1.6-0.6,3.4-1.4,5.3-2.2l5.6-2.5l0.6,0.7c1.6,1.8,3,3.8,4.1,5.8l2.5,4.7l-3.3,4.4c-1.2,1.6-2.6,3.1-4.1,4.4l-3.3,3.3l-5-1.2 c-2-0.5-3.9-1.2-5.6-2.2l-5-2.5l-4.7,3.1c-1.6,1.1-3.4,2.2-5.3,3.1l-5.6,3.6v0.6c0.8,2,1.8,3.9,3.1,5.6l2.8,3.9l5.3-1.2 c2-0.5,3.9-1.2,5.6-2.2l5.3-2.7l4.4,2.5c1.4,0.8,2.9,1.6,4.4,2.5l5.3,3.1l-0.6,0.7c-1.8,2-3.8,3.6-5.8,5l-4.1,2.7l-5.6-2.2 c-2-0.8-3.9-1.8-5.6-3.1l-4.1-3.1l-4.7,3.6c-1.6,1.2-3.4,2.3-5.3,3.1l-5.6,2.3l-2.5,0.9V142c0.8,2,1.8,3.9,3.1,5.6l2.5,3.6 l5.6-1.4c2-0.5,3.9-1.2,5.6-2.2l4.1-2.5l5,3.1c1.6,1,3.4,2,5.3,2.9l5.6,2.7l-2.5,4.1c-1.1,1.8-2.3,3.4-3.9,5l-3.3,3.6l-5.6-0.7 c-2-0.3-3.9-0.7-5.6-1.4l-4.1-1.4l-5.3,3.1c-1.8,1-3.6,2-5.6,2.9l-4.4,1.8l2.8,4.4c1.1,1.8,2.5,3.4,4.1,4.7l2.8,2.5l5.8-2.2 c2-0.8,3.9-1.8,5.6-3.1l4.1-3.1l4.7,3.6c1.6,1.2,3.4,2.3,5.3,3.1l5.6,2.3h0.7c2-1.6,3.6-3.6,5-5.8l2.7-4.1l-3.9-3.3 c-1.4-1.2-2.8-2.5-4.1-3.9l-2.8-3.3l-5.3,0.3c-2,0.1-3.9,0.2-5.6,0.2h-5.3l-4.1,3.9c-1.2,1.2-2.5,2.5-3.6,3.9l-2.8,3.9l0.9,5.8 c0.3,2,0.7,3.9,1.4,5.6l1.4,4.1l3.6-4.7c1.2-1.6,2.5-3.1,3.9-4.4l3.1-3.1l5.8,0.3c2,0.1,3.9,0.2,5.6,0.2h5.8l4.1-2.8 c1.4-1,2.8-2,4.1-3.3l3.1-3.3l-2.2-5.6c-0.8-2-1.8-3.9-3.1-5.6l-2.2-4.1l-5.3,2.5c-1.8,0.8-3.6,1.8-5.3,2.7l-5.3,2.5l-4.1-4.1 c-1.4-1.4-2.8-2.9-4.1-4.4l3.1-4.1l-3.1-5.3c-1.1-1.8-2.3-3.4-3.9-5l-3.1-3.3l-5.3,0.9c-1.8,0.3-3.6,0.7-5.3,1.2 l-5.3,1.8l-4.1-3.3c-1.4-1.1-2.8-2.3-4.1-3.6l-3.1-3.3l0.3-5.8c0.1-2,0.2-3.9,0.2-5.6v-5.8l3.9-2.8 c1.2-0.9,2.5-1.8,3.9-2.7l3.9-2.8l0.3,5.8c0.1,2,0.2,3.9,0.2,5.6v5.8l5.3,1.4c1.8,0.5,3.6,1,5.3,1.6l5.3,1.8l4.1-4.7c1.4-1.6,2.8-3.3,4.1-5l3.1-4.1l-4.4-3.9 c-1.6-1.4-3.3-2.8-5-4.1l-3.9-3.1l-5,4.4c-1.6,1.4-3.3,2.8-5,4.1l-4.4,3.9V93.5c0.5-2,1.2-3.9,2.2-5.6l1.8-3.3l5.6,2.7 c2,1,3.9,2,5.6,3.3l4.1,2.7l4.7-3.9c1.6-1.3,3.4-2.7,5.3-3.9l5.6-3.9l-0.7-0.6c-1.8-1.6-3.8-3-5.8-4.1l-4.7-2.5l-5.6,3.3 c-2,1.2-3.9,2.6-5.6,4.1l-4.1,3.3l-4.7-5c-1.6-1.8-3.3-3.4-5.3-5l-5.6-4.4l-0.7,0.6c-1.8,1.6-3.4,3.5-5,5.3l-3.3,4.1l5.3,2.7 c1.8,0.9,3.6,1.8,5.3,2.7l5.3,2.7l4.1-2.2c1.4-0.8,2.8-1.6,4.1-2.5l4.1-2.2l-2.2-5.6c-0.8-2-1.8-3.9-3.1-5.6l-2.2-4.1l-5.6,1.8 c-2,0.6-3.9,1.4-5.6,2.2l-4.1,1.8l-5-4.4c-1.6-1.4-3.4-2.9-5.3-4.1l-5.6-3.9l2.5-4.7c1-1.8,2-3.6,3.3-5.3l2.5-3.3l5.6,3.9 c2,1.3,3.9,2.7,5.6,4.1l4.1,2.8l4.7-2.5c1.6-0.8,3.4-1.8,5.3-2.7l5.6-2.5V86c-1.6,0-3.3-0.1-5-0.2l-5.8-0.3l-4.1,4.4 c-1.4,1.5-2.8,3-4.1,4.7l-3.1,3.9l3.6,5.3c1.2,1.8,2.5,3.6,3.9,5.3l3.3,4.1l5.6-3.1c2-1.1,3.9-2.3,5.6-3.6l4.1-2.8l4.7,4.4 c1.6,1.5,3.4,2.9,5.3,4.4l5.6,4.7l-3.3,5c-1.2,1.8-2.7,3.4-4.1,5l-3.3,3.9l-5.6-0.9c-2-0.3-3.9-0.7-5.6-1.2l-5.6-1.2l-4.1,5.3 c-1.4,1.8-2.8,3.6-4.1,5.3l-3.1,4.1l5,4.7c1.6,1.5,3.4,2.9,5,4.4l4.4,3.6l5.8-3.1c2-1.1,3.9-2.3,5.6-3.6l4.1-2.8l4.7,4.4 c1.6,1.5,3.4,2.9,5.3,4.4l5.6,4.7h0.7c1.8-1.4,3.4-3.1,4.7-5l2.8-3.9l-4.4-4.1c-1.5-1.4-2.9-2.8-4.4-4.4l-3.6-3.6l-5.3,2.2 c-1.8,0.8-3.6,1.6-5.3,2.5l-5.3,2.2l-4.1-3.9c-1.4-1.3-2.8-2.7-4.1-4.1l-3.1-3.9l3.3-5.6c1.1-1.8,2.3-3.6,3.6-5.3l-2.8-4.4 l-5.6-3.3c-2-1.2-3.9-2.5-5.6-3.9l-4.1-2.8l-4.7,3.1 c-1.6,1.1-3.4,2.2-5.3,3.3l-5.6,3.6l3.1,5c1.1,1.8,2.3,3.5,3.9,5l3.1,3.9l5.6-0.6c2-0.2,3.9-0.5,5.6-0.7l5.6-0.6 l4.1-5.3c1.4-1.8,2.8-3.6,4.1-5.3l3.1-4.1l-5.3-3.3c-1.8-1.1-3.6-2.3-5.3-3.3l-5.3-3.3l-4.1,5 c-1.4,1.6-2.8,3.4-4.1,5l-3.1,4.4l5.3,1.6c1.8,0.5,3.6,1.1,5.3,1.8l5.3,1.8l4.1-4.4c1.4-1.5,2.8-3,4.1-4.7l3.1-3.9 l-3.6-5.3c-1.2-1.8-2.5-3.6-3.9-5.3l-3.3-4.1l-5.6,3.1c-2,1.1-3.9,2.3-5.6,3.6l-4.1,2.8l-4.7-4.4 c-1.6-1.5-3.4-2.9-5.3-4.4l-5.6-4.7l-0.2,0.2c0.1,0.1,0.2,0.2,0.2,0.3c1.4,1.6,2.8,3.4,4.1,5l3.1,4.1l5.6-1.6 c2-0.5,3.9-1.1,5.6-1.8l5.6-1.8l4.1,4.4c1.4,1.5,2.8,3,4.1,4.7l3.1,3.9l-3.6,5.3c-1.2,1.8-2.5,3.6-3.9-5.3l-3.3-4.1 l-5.6,3.1c-2,1.1-3.9,2.3-5.6,3.6l-4.1,2.8l-4.7-4.4c-1.6-1.5-3.4-2.9-5.3-4.4l-5.6-4.7V124c-1.8,1.4-3.4,3.1-4.7,5l-2.8,3.9 l4.4,4.1c1.5,1.4,2.9,2.8,4.4,4.4l3.6,3.6l5.3-2.2c1.8-0.8,3.6-1.6,5.3-2.5l5.3-2.2l4.1,3.9c1.4,1.3,2.8,2.7,4.1,4.1 l3.1,3.9l-3.3,5.6c-1.1,1.8-2.3,3.6-3.6,5.3l-2.8,4.4l-5.6-3.3c-2-1.2-3.9-2.5-5.6-3.9l-4.1-2.8l-4.7,3.1 c-1.6,1.1-3.4,2.2-5.3,3.3l-5.6,3.6l3.1,5c1.1,1.8,2.3,3.5,3.9,5l3.1,3.9l5.6-0.6c2-0.2,3.9-0.5,5.6-0.7l5.6-0.6 l4.1-5.3c1.4-1.8,2.8-3.6,4.1-5.3l3.1-4.1l-5.3-3.3c-1.8-1.1-3.6-2.3-5.3-3.3l-5.3-3.3l-4.1,5 c-1.4,1.6-2.8,3.4-4.1,5l-3.1,4.4l5.3,1.6c1.8,0.5,3.6,1.1,5.3,1.8l5.3,1.8l4.1-4.4c1.4-1.5,2.8-3,4.1-4.7l3.1-3.9 l-3.6-5.3c-1.2-1.8-2.5-3.6-3.9-5.3l-3.3-4.1l-5.6,3.1c-2,1.1-3.9,2.3-5.6,3.6l-4.1,2.8l-4.7-4.4 c-1.6-1.5-3.4-2.9-5.3-4.4l-5.6-4.7l-0.2,0.2c0.1,0.1,0.2,0.2,0.2,0.3c1.4,1.6,2.8,3.4,4.1,5l3.1,4.1l5.6-1.6 c2-0.5,3.9-1.1,5.6-1.8l5.6-1.8l4.1,4.4c1.4,1.5,2.8,3,4.1,4.7l3.1,3.9l-3.6,5.3c-1.2,1.8-2.5,3.6-3.9-5.3l-3.3-4.1 l-5.6,3.1c-2,1.1-3.9,2.3-5.6,3.6l-4.1,2.8l-4.7-4.4c-1.6-1.5-3.4-2.9-5.3-4.4l-5.6-4.7V124zM163.6,85.3l5.8,2.2c2,0.8,3.9,1.8,5.6,3.1l4.1,3.1l4.7-3.6c1.6-1.2,3.4-2.3,5.3-3.1l5.6-2.3 c2-0.8,3.9-1.8,5.6-3.1l0.6-0.5l-4.1-4.7c-1.6-1.8-3.5-3.4-5.6-4.7l-4.1-2.5l-5.8,1.4c-2,0.5-3.9,1.2-5.6,2.2l-4.1,2.5 l-4.7-1.8c-1.6-0.6-3.4-1.4-5.3-2.2l-5.6-2.5l-0.6,0.7c-1.6,1.8-3,3.8-4.1,5.8l-2.5,4.7l3.3,4.4c1.2,1.6,2.6,3.1,4.1,4.4 l3.3,3.3l5-1.2c2-0.5,3.9-1.2,5.6-2.2l5-2.5l4.7,3.1c1.6,1.1,3.4,2.2,5.3,3.1l5.6,3.6v-0.6c-0.8-2-1.8-3.9-3.1-5.6 l-2.8-3.9l-5.3-1.2c-2-0.5-3.9-1.2-5.6-2.2l-5.3-2.7l-4.4,2.5c-1.4,0.8-2.9,1.6-4.4,2.5l-5.3,3.1l0.6,0.7 c1.8,2,3.8,3.6,5.8,5l4.1,2.7l5.6-2.2c2-0.8,3.9-1.8,5.6-3.1l4.1-3.1l4.7,3.6c1.6,1.2,3.4,2.3,5.3,3.1l5.6,2.3l2.5,0.9 V142c-0.8-2-1.8-3.9-3.1-5.6l-2.5-3.6l-5.6-1.4c-2-0.5-3.9-1.2-5.6-2.2l-4.1-2.5l-5,3.1c-1.6,1-3.4,2-5.3,2.9l-5.6,2.7 l2.5,4.1c1.1,1.8,2.3,3.4,3.9,5l3.3,3.6l5.6-0.7c2-0.3,3.9-0.7,5.6-1.4l4.1-1.4l5.3,3.1c1.8,1,3.6,2,5.6,2.9l4.4,1.8 l-2.8,4.4c-1.1,1.8-2.5,3.4-4.1,4.7l-2.8,2.5l-5.8-2.2c-2-0.8-3.9-1.8-5.6-3.1l-4.1-3.1l-4.7,3.6 c-1.6,1.2-3.4,2.3-5.3,3.1l-5.6,2.3h-0.7c-2-1.6-3.6-3.6-5-5.8l-2.7-4.1l3.9-3.3c1.4-1.2,2.8-2.5,4.1-3.9l2.8-3.3 l5.3,0.3c2,0.1,3.9,0.2,5.6,0.2h5.3l4.1,3.9c1.2,1.2,2.5,2.5,3.6,3.9l2.8,3.9l-0.9,5.8c-0.3,2-0.7,3.9-1.4,5.6l-1.4,4.1 l-3.6-4.7c-1.2-1.6-2.5-3.1-3.9-4.4l-3.1-3.1l-5.8,0.3c-2,0.1-3.9,0.2-5.6,0.2h-5.8l-4.1-2.8c-1.4-1-2.8-2-4.1-3.3 l-3.1-3.3l2.2-5.6c0.8-2,1.8-3.9,3.1-5.6l2.2-4.1l5.3,2.5c1.8,0.8,3.6,1.8,5.3,2.7l5.3,2.5l4.1-4.1 c1.4-1.4,2.8-2.9,4.1-4.4l3.1-4.1l-3.1-5.3c-1.1-1.8-2.3-3.4-3.9-5l-3.1-3.3l-5.3,0.9c-1.8,0.3-3.6,0.7-5.3,1.2 l-5.3,1.8l-4.1-3.3c-1.4-1.1-2.8-2.3-4.1-3.6l-3.1-3.3l0.3-5.8c0.1-2,0.2-3.9,0.2-5.6v-5.8l3.9-2.8 c1.2-0.9,2.5-1.8,3.9-2.7l3.9-2.8l0.3,5.8c0.1,2,0.2,3.9,0.2,5.6v-5.8l-5.3-1.4c-1.8-0.5-3.6-1-5.3-1.6l-5.3-1.8 l-4.1,4.7c-1.4,1.6-2.8,3.3-4.1,5l-3.1,4.1l4.4-3.9c1.6-1.4,3.3-2.8,5-4.1l3.9-3.1l5,4.4c1.6,1.4,3.3,2.8,5,4.1 l4.4,3.9V93.5c-0.5-2-1.2-3.9-2.2-5.6l-1.8-3.3l-5.6,2.7c-2,1-3.9,2-5.6,3.3l-4.1,2.7l-4.7-3.9c-1.6-1.3-3.4-2.7-5.3-3.9 l-5.6-3.9l0.7-0.6c1.8-1.6,3.8-3,5.8-4.1l4.7-2.5l5.6,3.3c2,1.2,3.9,2.6,5.6,4.1l4.1,3.3l4.7-5c1.6-1.8,3.3-3.4,5.3-5 l5.6-4.4l0.7,0.6c1.8,1.6,3.4,3.5,5,5.3l3.3,4.1l-5.3,2.7c-1.8,0.9-3.6,1.8-5.3,2.7l-5.3,2.7l-4.1-2.2 c-1.4-0.8-2.8-1.6-4.1-2.5l-4.1-2.2l2.2-5.6c0.8-2,1.8-3.9,3.1-5.6l2.2-4.1l5.6,1.8c2,0.6,3.9,1.4,5.6,2.2l4.1,1.8 l5-4.4c1.6-1.4,3.4-2.9,5.3-4.1l5.6-3.9l-2.5-4.7c-1-1.8-2-3.6-3.3-5.3l-2.5-3.3l-5.6,3.9c-2,1.3-3.9,2.7-5.6,4.1 l-4.1,2.8l-4.7-2.5c-1.6-0.8-3.4-1.8-5.3-2.7l-5.6-2.5V86c1.6,0,3.3-0.1,5-0.2l5.8-0.3l4.1,4.4c1.4,1.5,2.8,3,4.1,4.7 l3.1,3.9l-3.6,5.3c-1.2,1.8-2.5,3.6-3.9,5.3l-3.3,4.1l-5.6-3.1c-2-1.1-3.9-2.3-5.6-3.6l-4.1-2.8l-4.7,4.4 c-1.6,1.5-3.4,2.9-5.3,4.4l-5.6,4.7l3.3,5c1.2,1.8,2.7,3.4,4.1,5l3.3,3.9l5.6-0.9c2-0.3,3.9-0.7,5.6-1.2l5.6-1.2 l4.1,5.3c1.4,1.8,2.8,3.6,4.1,5.3l3.1,4.1l-5,4.7c-1.6,1.5-3.4,2.9-5,4.4l-4.4,3.6l-5.8-3.1c-2-1.1-3.9-2.3-5.6-3.6 l-4.1-2.8l-4.7,4.4c-1.6,1.5-3.4,2.9-5.3,4.4l-5.6,4.7h-0.7c-1.8-1.4-3.4-3.1-4.7-5l-2.8-3.9l4.4-4.1 c1.5-1.4,2.9-2.8,4.4-4.4l3.6-3.6l5.3,2.2c1.8,0.8,3.6,1.6,5.3,2.5l5.3,2.2l4.1,3.9c1.4,1.3,2.8,2.7,4.1,4.1 l3.1,3.9l-3.3,5.6c-1.1,1.8-2.3,3.6-3.6,5.3l-2.8,4.4l-5.6-3.3c-2-1.2-3.9-2.5-5.6-3.9l-4.1-2.8l-4.7,3.1 c-1.6,1.1-3.4,2.2-5.3,3.3l-5.6,3.6l3.1,5c1.1,1.8,2.3,3.5,3.9,5l3.1,3.9l5.6-0.6c2-0.2,3.9-0.5,5.6-0.7l5.6-0.6 l4.1-5.3c1.4-1.8,2.8-3.6,4.1-5.3l3.1-4.1l-5.3-3.3c-1.8-1.1-3.6-2.3-5.3-3.3l-5.3-3.3l-4.1,5 c-1.4,1.6-2.8,3.4-4.1,5l-3.1,4.4l5.3,1.6c1.8,0.5,3.6,1.1,5.3,1.8l5.3,1.8l4.1-4.4c1.4-1.5,2.8-3,4.1-4.7l3.1-3.9 l-3.6-5.3c-1.2-1.8-2.5-3.6-3.9-5.3l-3.3-4.1l-5.6,3.1c-2,1.1-3.9,2.3-5.6,3.6l-4.1,2.8l-4.7-4.4 c-1.6-1.5-3.4-2.9-5.3-4.4l-5.6-4.7l-0.2,0.2c0.1,0.1,0.2,0.2,0.2,0.3c1.4,1.6,2.8,3.4,4.1,5l3.1,4.1l5.6-1.6 c2-0.5,3.9-1.1,5.6-1.8l5.6-1.8l4.1,4.4c1.4,1.5,2.8,3,4.1,4.7l3.1,3.9l-3.6,5.3c-1.2,1.8-2.5,3.6-3.9-5.3l-3.3-4.1 l-5.6,3.1c-2,1.1-3.9,2.3-5.6,3.6l-4.1,2.8l-4.7-4.4c-1.6-1.5-3.4-2.9-5.3-4.4l-5.6-4.7V124z" stroke="url(#circuit-gradient)" strokeWidth="0.5" fill="none"/>
            </g>

            <g className="opacity-0 animate-text-fade-in" style={{ animationDelay: '1.5s', animationDuration: '1s' }}>
                <text x="125" y="225" fontFamily="Poppins, sans-serif" fontSize="34" fontWeight="600" fill="white" textAnchor="middle" letterSpacing="4">
                    MIR
                    <tspan visibility="hidden">O</tspan>
                    VA AI
                </text>
                
                <g transform="translate(108, 207)">
                    <circle cx="12" cy="10" r="10" stroke="white" strokeWidth="2.5" fill="none"/>
                    <path d="M12 13.5V6.5M9.5 9L12 6.5L14.5 9" stroke="#00F0FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="animate-arrow-pulse" style={{ animationDelay: '2.5s' }}/>
                </g>
            </g>
        </svg>
    </div>
);

export const SplashScreen: React.FC = () => (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-mirova-bg-dark animate-splash-fade-out" style={{ animationDelay: '3.0s' }}>
        <div className="absolute inset-0 z-0 overflow-hidden">
            <div className="absolute top-0 -left-1/4 w-full h-full bg-gradient-to-br from-purple-900/50 via-blue-900/30 to-transparent rounded-full filter blur-3xl animate-pulse opacity-50"></div>
            <div className="absolute bottom-0 -right-1/4 w-full h-full bg-gradient-to-tl from-indigo-900/50 via-pink-900/30 to-transparent rounded-full filter blur-3xl animate-pulse animation-delay-4000 opacity-50"></div>
        </div>
        <AnimatedMirovaLogo />
    </div>
);