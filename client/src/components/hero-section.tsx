import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/language-provider";
import { Camera, CheckCircle2, Sparkles, Shield } from "lucide-react";
import heroImage from "@assets/generated_images/Maharashtra_farmer_inspecting_healthy_crops_516bcc1b.png";

export function HeroSection({ onDetectClick }: { onDetectClick: () => void }) {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-[70vh] md:min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background with parallax effect */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Enhanced gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
      
      {/* Floating decorative elements */}
      <div className="absolute top-20 left-10 opacity-20">
        <Sparkles className="w-8 h-8 text-primary float" />
      </div>
      <div className="absolute top-40 right-20 opacity-15">
        <Shield className="w-12 h-12 text-primary float-delayed" />
      </div>
      <div className="absolute bottom-40 left-20 opacity-10">
        <Camera className="w-16 h-16 text-primary pulse-soft" />
      </div>

      <div className="relative z-10 container mx-auto px-6 py-20 text-center">
        <div className="max-w-3xl mx-auto space-y-8">
          {/* Animated title */}
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight slide-in-down">
            {t("hero.title")}
          </h1>
          
          {/* Enhanced subtitle */}
          <p className="text-xl md:text-2xl text-white/90 slide-in-up">
            {t("hero.subtitle")}
          </p>

          {/* Enhanced CTA Button */}
          <div className="slide-in-up" style={{ animationDelay: '0.2s' }}>
            <Button
              size="lg"
              onClick={onDetectClick}
              className="h-16 px-12 text-xl font-semibold relative overflow-hidden border-animated button-lift group bg-gradient-primary hover:shadow-strong transition-all duration-300"
              data-testid="button-detect-disease"
            >
              <div className="absolute inset-0 bg-white/20 scale-0 group-hover:scale-100 transition-transform duration-300 rounded-inherit" />
              <Camera className="mr-3 h-6 w-6 group-hover:rotate-12 transition-transform duration-300" />
              <span className="relative z-10">{t("hero.cta")}</span>
              <div className="absolute -top-2 -right-2">
                <div className="w-4 h-4 bg-yellow-400 rounded-full animate-ping opacity-75"></div>
              </div>
            </Button>
          </div>

          {/* Enhanced trust indicator */}
          <div className="flex items-center justify-center gap-3 text-white/80 slide-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="relative">
              <CheckCircle2 className="w-6 h-6 text-primary animate-pulse" />
              <div className="absolute inset-0 w-6 h-6 bg-primary rounded-full animate-ping opacity-20"></div>
            </div>
            <span className="text-lg font-medium">{t("hero.trust")}</span>
            <div className="flex gap-1 ml-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
            </div>
          </div>

          {/* Feature highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12 slide-in-up" style={{ animationDelay: '0.6s' }}>
            <div className="glass rounded-xl p-4 text-white/90">
              <div className="text-2xl font-bold text-primary">AI</div>
              <div className="text-sm">Powered Detection</div>
            </div>
            <div className="glass rounded-xl p-4 text-white/90">
              <div className="text-2xl font-bold text-primary">24/7</div>
              <div className="text-sm">Expert Support</div>
            </div>
            <div className="glass rounded-xl p-4 text-white/90">
              <div className="text-2xl font-bold text-primary">3</div>
              <div className="text-sm">Languages</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
}
