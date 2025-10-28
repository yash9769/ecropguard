import { HeroSection } from "../hero-section";
import { LanguageProvider } from "../language-provider";

export default function HeroSectionExample() {
  return (
    <LanguageProvider>
      <HeroSection onDetectClick={() => console.log("Detect clicked")} />
    </LanguageProvider>
  );
}
