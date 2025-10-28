import React, { useState, useEffect, useContext } from 'react';
import { Theme, Feature, ChatMessage, HistoryItem } from './types';
import { Header, FloatingMenu, SplashScreen } from './components';
import { ChatView, ImageView, MirovaCoderView, SttView, HistoryView, AboutView } from './features';
import { AuthProvider, AuthContext, HistoryProvider, ChatProvider, ChatContext, ImageProvider, CoderProvider, SttProvider, ImageContext, CoderContext, SttContext } from './store';
import { AuthScreens } from './auth';
import { aiInitializationError } from './gemini';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <HistoryProvider>
        <ChatProvider>
          <ImageProvider>
            <CoderProvider>
              <SttProvider>
                <MirovaApp />
              </SttProvider>
            </CoderProvider>
          </ImageProvider>
        </ChatProvider>
      </HistoryProvider>
    </AuthProvider>
  );
};

const MirovaApp: React.FC = () => {
    const { user } = useContext(AuthContext);
    const [isSplashing, setIsSplashing] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsSplashing(false);
        }, 3500); // Splash screen visible for 3.5 seconds

        return () => clearTimeout(timer);
    }, []);

    const [theme, setTheme] = useState<Theme>(() => {
        if (typeof window !== 'undefined' && window.localStorage) {
          const storedTheme = window.localStorage.getItem('mirova-theme') as Theme;
          return storedTheme || Theme.Dark;
        }
        return Theme.Dark;
    });

    useEffect(() => {
        const root = window.document.documentElement;
        root.classList.remove(theme === Theme.Dark ? Theme.Light : Theme.Dark);
        root.classList.add(theme);
        localStorage.setItem('mirova-theme', theme);
    }, [theme]);

    if (aiInitializationError) {
        return (
             <div className="min-h-screen w-full flex items-center justify-center bg-mirova-bg-dark text-white p-4">
                <div className="max-w-2xl text-center bg-red-900/50 p-8 rounded-lg ring-1 ring-red-500/50">
                    <h1 className="text-3xl font-bold text-red-300 mb-4">Application Initialization Failed</h1>
                    <p className="text-red-200 mb-6">
                        MIROVA couldn't connect to the AI services. This can happen if the application is deployed
                        outside of its intended environment, where required configurations like an API key are missing.
                    </p>
                    <div className="bg-black/50 p-4 rounded-md text-left">
                        <p className="font-semibold text-red-300 mb-2">Error Details:</p>
                        <code className="text-sm text-red-200">{aiInitializationError.message}</code>
                    </div>
                </div>
            </div>
        )
    }
    
    return (
        <div className={`min-h-screen font-sans ${theme === Theme.Light ? 'bg-mirova-bg-light text-gray-900' : 'bg-mirova-bg-dark text-gray-100 dark'} transition-colors duration-300`}>
            {isSplashing ? (
                <SplashScreen />
            ) : !user ? (
                 <AuthScreens />
            ) : (
                <MainApp theme={theme} setTheme={setTheme} />
            )}
        </div>
    );
};

interface MainAppProps {
    theme: Theme;
    setTheme: (theme: Theme) => void;
}

const MainApp: React.FC<MainAppProps> = ({ theme, setTheme }) => {
    const [activeFeature, setActiveFeature] = useState<Feature>(Feature.Chat);
    const { setMessages } = useContext(ChatContext);
    const imageContext = useContext(ImageContext);
    const coderContext = useContext(CoderContext);
    const sttContext = useContext(SttContext);

    const loadItemFromHistory = (item: HistoryItem) => {
        if (!item) return;

        switch (item.feature) {
            case Feature.Chat:
                if (item.messages) setMessages(item.messages);
                break;
            case Feature.Image:
                imageContext.setPrompt(item.prompt);
                if (item.imagePayload) {
                    imageContext.setStyle(item.imagePayload.style);
                    imageContext.setResolution(item.imagePayload.aspectRatio);
                    imageContext.setSourceImages(item.imagePayload.sourceImages || []);
                }
                imageContext.setGeneratedImage(item.result.imageUrl || null);
                break;
            case Feature.MirovaCoder:
                coderContext.setPrompt(item.prompt);
                coderContext.setResult(item.result.text || '');
                if (item.coderPayload) {
                    coderContext.setLanguage(item.coderPayload.language);
                }
                break;
            case Feature.STT:
                sttContext.setTranscription(item.result.text || '');
                break;
            default:
                break;
        }
        
        setActiveFeature(item.feature);
    };

    const renderFeature = () => {
        switch (activeFeature) {
          case Feature.Chat: return <ChatView />;
          case Feature.Image: return <ImageView />;
          case Feature.MirovaCoder: return <MirovaCoderView />;
          case Feature.STT: return <SttView />;
          case Feature.History: return <HistoryView loadItemFromHistory={loadItemFromHistory} />;
          case Feature.About: return <AboutView />;
          default: return <ChatView />;
        }
    };

    return (
        <>
           <div className="absolute inset-0 z-0 overflow-hidden">
                <div className="absolute top-0 -left-1/4 w-full h-full bg-gradient-to-br from-purple-900/50 via-blue-900/30 to-transparent rounded-full filter blur-3xl animate-pulse opacity-30 dark:opacity-50"></div>
                <div className="absolute bottom-0 -right-1/4 w-full h-full bg-gradient-to-tl from-indigo-900/50 via-pink-900/30 to-transparent rounded-full filter blur-3xl animate-pulse animation-delay-4000 opacity-30 dark:opacity-50"></div>
            </div>
            <div className="relative z-10 min-h-screen flex flex-col">
                <Header theme={theme} setTheme={setTheme} />
                <main className="flex-grow pt-16 pb-28">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-full">
                       {renderFeature()}
                    </div>
                </main>
                <FloatingMenu activeFeature={activeFeature} setActiveFeature={setActiveFeature} />
            </div>
        </>
    );
};

export default App;