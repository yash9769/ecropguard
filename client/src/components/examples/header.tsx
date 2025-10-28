import { Header } from "../header";
import { ThemeProvider } from "../theme-provider";
import { LanguageProvider } from "../language-provider";

export default function HeaderExample() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Header />
      </LanguageProvider>
    </ThemeProvider>
  );
}
