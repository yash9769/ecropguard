import { useState } from "react";
import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { FeaturesSection } from "@/components/features-section";
import { UploadZone } from "@/components/upload-zone";
import { DiseaseResult, DiseaseDetection } from "@/components/disease-result";
import { RemedyGuide } from "@/components/remedy-guide";
import { ExpertConnect } from "@/components/expert-connect";
import { Chatbot } from "@/components/chatbot";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

export default function Home() {
  const { toast } = useToast();
  const [currentView, setCurrentView] = useState<"hero" | "upload" | "result">("hero");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string | null>(null);
  const [detection, setDetection] = useState<DiseaseDetection | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleDetectClick = () => {
    setCurrentView("upload");
  };

  const handleImageSelect = (file: File) => {
    setSelectedFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setUploadedImageUrl(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = () => {
    if (!selectedFile || !uploadedImageUrl) return;

    setIsAnalyzing(true);
    setTimeout(() => {
      const mockDetection: DiseaseDetection = {
        diseaseName: "Fusarium Wilt (Blackgram)",
        confidence: 87,
        severity: "moderate",
        diseaseImage: "https://placehold.co/400x300/dc2626/white?text=Infected+Leaf",
        healthyImage: "https://placehold.co/400x300/22c55e/white?text=Healthy+Leaf",
        symptoms: [
          "Yellowing of lower leaves",
          "Wilting of entire plant",
          "Brown discoloration of stem",
          "Stunted growth",
        ],
        prevention: [
          "Use disease-free seeds from certified sources",
          "Practice crop rotation with non-host crops for 2-3 years",
          "Ensure proper field drainage to avoid waterlogging",
          "Apply organic matter to improve soil health",
          "Use resistant varieties if available",
        ],
        treatment: {
          chemical: [
            "Apply Carbendazim 50% WP @ 1g/liter as soil drench around the root zone",
            "Use Mancozeb 75% WP @ 2.5g/liter as foliar spray every 10 days",
            "Spray Copper oxychloride 50% WP @ 3g/liter for 3-4 applications",
          ],
          organic: [
            "Apply Neem cake @ 200kg/acre to soil before sowing",
            "Use Trichoderma viride @ 4g/kg seeds for seed treatment",
            "Spray Neem oil 0.3% @ 5ml/liter as foliar application",
            "Apply vermicompost enriched with beneficial microbes",
          ],
          cultural: [
            "Remove and destroy infected plants immediately to prevent spread",
            "Deep plow the field in summer to expose soil pathogens to sunlight",
            "Avoid waterlogging and maintain proper drainage systems",
            "Adopt balanced fertilization - avoid excessive nitrogen",
          ],
        },
      };

      setDetection(mockDetection);
      setIsAnalyzing(false);
      setCurrentView("result");
    }, 2000);
  };

  const handleFeedback = (feedback: "correct" | "unsure" | "incorrect") => {
    console.log("Feedback received:", feedback);
    toast({
      title: "Thank you for your feedback!",
      description: "Your input helps us improve disease detection accuracy.",
    });
  };

  const handleNewDetection = () => {
    setCurrentView("upload");
    setSelectedFile(null);
    setUploadedImageUrl(null);
    setDetection(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {currentView === "hero" && (
          <>
            <HeroSection onDetectClick={handleDetectClick} />
            <FeaturesSection />
            <div id="expert" className="py-12 md:py-20">
              <div className="container mx-auto px-6">
                <ExpertConnect />
              </div>
            </div>
          </>
        )}

        {currentView === "upload" && (
          <div className="container mx-auto px-6 py-12 md:py-20">
            <div className="max-w-4xl mx-auto space-y-8">
              <UploadZone onImageSelect={handleImageSelect} />

              {selectedFile && uploadedImageUrl && (
                <div className="text-center">
                  <Button
                    size="lg"
                    className="h-16 px-12 text-xl font-semibold"
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                    data-testid="button-analyze-leaf"
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="mr-3 h-6 w-6 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      "Analyze Leaf"
                    )}
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}

        {currentView === "result" && detection && uploadedImageUrl && (
          <div className="container mx-auto px-6 py-12 md:py-20">
            <div className="max-w-6xl mx-auto space-y-8">
              <DiseaseResult
                detection={detection}
                uploadedImage={uploadedImageUrl}
                onFeedback={handleFeedback}
              />
              <RemedyGuide detection={detection} />

              <div className="flex justify-center gap-4">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-14 px-8 text-lg"
                  onClick={handleNewDetection}
                  data-testid="button-new-detection"
                >
                  Detect Another Disease
                </Button>
              </div>
            </div>
          </div>
        )}
      </main>

      <Chatbot />
      <Footer />
    </div>
  );
}
