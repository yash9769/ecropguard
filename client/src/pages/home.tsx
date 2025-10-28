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
import { useLanguage } from "@/components/language-provider";
import { apiRequest } from "@/lib/queryClient";

export default function Home() {
  const { toast } = useToast();
  const { language } = useLanguage();
  const [currentView, setCurrentView] = useState<"hero" | "upload" | "result">("hero");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string | null>(null);
  const [detection, setDetection] = useState<DiseaseDetection | null>(null);
  const [detectionId, setDetectionId] = useState<string | null>(null);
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

  const handleAnalyze = async () => {
    if (!selectedFile || !uploadedImageUrl) return;

    setIsAnalyzing(true);
    
    try {
      const formData = new FormData();
      formData.append("image", selectedFile);
      formData.append("language", language);

      const response = await fetch("/api/detect-disease", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to analyze image");
      }

      const data = await response.json();
      
      setDetectionId(data.detectionId);
      
      if (data.diseaseInfo) {
        const detectionData: DiseaseDetection = {
          diseaseName: data.diseaseName,
          confidence: data.confidence,
          severity: data.severity,
          diseaseImage: data.diseaseInfo.images.infected,
          healthyImage: data.diseaseInfo.images.healthy,
          symptoms: data.diseaseInfo.symptoms,
          prevention: data.diseaseInfo.prevention,
          treatment: data.diseaseInfo.treatment,
        };
        setDetection(detectionData);
        setCurrentView("result");
      } else {
        toast({
          title: "Disease Not Found",
          description: `Detected: ${data.diseaseName} - This disease is not in our database yet.`,
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error analyzing image:", error);
      toast({
        title: "Analysis Failed",
        description: "Failed to analyze the image. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFeedback = async (feedback: "correct" | "unsure" | "incorrect") => {
    if (!detectionId) return;

    try {
      await apiRequest("POST", `/api/feedback/${detectionId}`, { feedback });

      toast({
        title: "Thank you for your feedback!",
        description: "Your input helps us improve disease detection accuracy.",
      });
    } catch (error) {
      console.error("Error submitting feedback:", error);
    }
  };

  const handleNewDetection = () => {
    setCurrentView("upload");
    setSelectedFile(null);
    setUploadedImageUrl(null);
    setDetection(null);
    setDetectionId(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {currentView === "hero" && (
          <div className="slide-in-up">
            <HeroSection onDetectClick={handleDetectClick} />
            <FeaturesSection />
            <div id="expert" className="py-12 md:py-20 gradient-bg">
              <div className="container mx-auto px-6">
                <ExpertConnect />
              </div>
            </div>
          </div>
        )}

        {currentView === "upload" && (
          <div className="container mx-auto px-6 py-12 md:py-20">
            <div className="max-w-4xl mx-auto space-y-8">
              <div className="text-center space-y-4 slide-in-down">
                <div className="w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center mx-auto shadow-soft float">
                  <Loader2 className="w-8 h-8 text-primary-foreground" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gradient">
                  Upload & Analyze
                </h2>
                <p className="text-lg text-muted-foreground">
                  Let's diagnose your crop disease with AI-powered technology
                </p>
              </div>
              
              <UploadZone onImageSelect={handleImageSelect} />

              {selectedFile && uploadedImageUrl && (
                <div className="text-center slide-in-up" style={{ animationDelay: '0.3s' }}>
                  <Button
                    size="lg"
                    className="h-16 px-12 text-xl font-semibold relative overflow-hidden border-animated button-lift group bg-gradient-primary hover:shadow-strong transition-all duration-300"
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                    data-testid="button-analyze-leaf"
                  >
                    <div className="absolute inset-0 bg-white/20 scale-0 group-hover:scale-100 transition-transform duration-300 rounded-inherit" />
                    {isAnalyzing ? (
                      <div className="relative z-10 flex items-center gap-3">
                        <div className="spinner">
                          <Loader2 className="h-6 w-6" />
                        </div>
                        <span>Analyzing...</span>
                      </div>
                    ) : (
                      <div className="relative z-10 flex items-center gap-3">
                        <span>Analyze Leaf</span>
                        <div className="w-2 h-2 bg-white rounded-full animate-ping"></div>
                      </div>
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
              {/* Results header */}
              <div className="text-center space-y-4 slide-in-down">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center float">
                    <span className="text-2xl">🔬</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-gradient">
                    Disease Analysis Results
                  </h2>
                </div>
                <p className="text-lg text-muted-foreground">
                  AI-powered diagnosis with treatment recommendations
                </p>
              </div>

              <DiseaseResult
                detection={detection}
                uploadedImage={uploadedImageUrl}
                onFeedback={handleFeedback}
              />
              
              <div className="slide-in-up" style={{ animationDelay: '0.2s' }}>
                <RemedyGuide detection={detection} />
              </div>

              <div className="flex justify-center gap-4 slide-in-up" style={{ animationDelay: '0.4s' }}>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-14 px-8 text-lg border-2 hover:border-primary hover:bg-primary/5 transition-all duration-300 interactive button-lift"
                  onClick={handleNewDetection}
                  data-testid="button-new-detection"
                >
                  <div className="flex items-center gap-3">
                    <span>Detect Another Disease</span>
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                  </div>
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
