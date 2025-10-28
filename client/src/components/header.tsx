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
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
      <div className="container mx-auto px-6 h-16 md:h-20 flex items-center justify-between gap-4">
        <Link href="/">
          <a className="flex items-center gap-3 hover-elevate active-elevate-2 px-3 py-2 rounded-md" data-testid="link-home">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-md bg-primary flex items-center justify-center text-primary-foreground font-bold text-xl">
              E
            </div>
            <span className="text-xl md:text-2xl font-bold">{t("app.title")}</span>
          </a>
        </Link>

        <div className="flex items-center gap-2 md:gap-4">
          <div className="flex gap-1">
            {languages.map((lang) => (
              <Button
                key={lang.code}
                variant={language === lang.code ? "default" : "ghost"}
                size="sm"
                onClick={() => setLanguage(lang.code)}
                className="h-10 px-3 text-base"
                data-testid={`button-language-${lang.code}`}
              >
                <span className="mr-1">{lang.flag}</span>
                <span className="hidden md:inline">{lang.label}</span>
              </Button>
            ))}
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="w-10 h-10 md:w-12 md:h-12"
            data-testid="button-theme-toggle"
          >
            {theme === "dark" ? (
              <Sun className="w-5 h-5 md:w-6 md:h-6" />
            ) : (
              <Moon className="w-5 h-5 md:w-6 md:h-6" />
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
