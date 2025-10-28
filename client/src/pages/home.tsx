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
