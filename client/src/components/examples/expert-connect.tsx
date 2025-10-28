import { ExpertConnect } from "../expert-connect";
import { LanguageProvider } from "../language-provider";
import { Toaster } from "@/components/ui/toaster";

export default function ExpertConnectExample() {
  return (
    <LanguageProvider>
      <div className="p-8">
        <ExpertConnect />
        <Toaster />
      </div>
    </LanguageProvider>
  );
}
