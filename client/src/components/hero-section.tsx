import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/language-provider";
import { Camera, CheckCircle2 } from "lucide-react";
import heroImage from "@assets/generated_images/Maharashtra_farmer_inspecting_healthy_crops_516bcc1b.png";

export function HeroSection({ onDetectClick }: { onDetectClick: () => void }) {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-[70vh] md:min-h-[80vh] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />

      <div className="relative z-10 container mx-auto px-6 py-20 text-center">
        <div className="max-w-3xl mx-auto space-y-8">
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
            {t("hero.title")}
          </h1>
          <p className="text-xl md:text-2xl text-white/90">
            {t("hero.subtitle")}
          </p>

          <Button
            size="lg"
            onClick={onDetectClick}
            className="h-16 px-12 text-xl font-semibold"
            data-testid="button-detect-disease"
          >
            <Camera className="mr-3 h-6 w-6" />
            {t("hero.cta")}
          </Button>

          <div className="flex items-center justify-center gap-2 text-white/80">
            <CheckCircle2 className="w-5 h-5 text-primary" />
            <span className="text-lg">{t("hero.trust")}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
