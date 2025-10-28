import { Chatbot } from "../chatbot";
import { LanguageProvider } from "../language-provider";

export default function ChatbotExample() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background p-8">
        <div className="text-center">
          <p className="text-lg text-muted-foreground">Click the chatbot button in the bottom right corner</p>
        </div>
        <Chatbot />
      </div>
    </LanguageProvider>
  );
}
