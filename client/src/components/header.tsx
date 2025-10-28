import { Moon, Sun, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/theme-provider";
import { useLanguage, Language } from "@/components/language-provider";
import { Link } from "wouter";

export function Header() {
  const { theme, setTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: "en", label: "English", flag: "🇬🇧" },
    { code: "hi", label: "हिंदी", flag: "🇮🇳" },
    { code: "mr", label: "मराठी", flag: "🇮🇳" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur-md shadow-soft">
      <div className="container mx-auto px-6 h-16 md:h-20 flex items-center justify-between gap-4">
        <Link 
          href="/" 
          className="flex items-center gap-3 hover-elevate active-elevate-2 px-3 py-2 rounded-xl interactive group" 
          data-testid="link-home"
        >
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gradient-primary flex items-center justify-center text-primary-foreground font-bold text-xl shadow-soft group-hover:shadow-strong transition-all duration-300">
            <span className="float">E</span>
          </div>
          <span className="text-xl md:text-2xl font-bold text-gradient">
            {t("app.title")}
          </span>
        </Link>

        <div className="flex items-center gap-2 md:gap-4">
          <div className="flex gap-1 glass rounded-xl p-1">
            {languages.map((lang, index) => (
              <Button
                key={lang.code}
                variant={language === lang.code ? "default" : "ghost"}
                size="sm"
                onClick={() => setLanguage(lang.code)}
                className={`h-10 px-3 text-base relative overflow-hidden ${
                  language === lang.code ? 'shadow-soft' : ''
                }`}
                data-testid={`button-language-${lang.code}`}
              >
                {language === lang.code && (
                  <div className="absolute inset-0 bg-gradient-primary opacity-20 scale-in" />
                )}
                <span className="mr-1 hover:scale-110 transition-transform">{lang.flag}</span>
                <span className="hidden md:inline">{lang.label}</span>
              </Button>
            ))}
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="w-10 h-10 md:w-12 md:h-12 rounded-xl interactive button-lift"
            data-testid="button-theme-toggle"
          >
            <div className="relative">
              <Sun className={`w-5 h-5 md:w-6 md:h-6 transition-all duration-300 ${theme === 'dark' ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'}`} />
              <Moon className={`absolute inset-0 w-5 h-5 md:w-6 md:h-6 transition-all duration-300 ${theme === 'dark' ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'}`} />
            </div>
          </Button>
        </div>
      </div>
    </header>
  );
}
