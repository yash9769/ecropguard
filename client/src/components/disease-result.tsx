import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/language-provider";
import { CheckCircle2, XCircle, HelpCircle, Info } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { useState } from "react";

export interface DiseaseDetection {
  diseaseName: string;
  confidence: number;
  severity: "mild" | "moderate" | "severe";
  diseaseImage: string;
  healthyImage: string;
  symptoms: string[];
  prevention: string[];
  treatment: {
    chemical: string[];
    organic: string[];
    cultural: string[];
  };
}

interface DiseaseResultProps {
  detection: DiseaseDetection;
  uploadedImage: string;
  onFeedback: (feedback: "correct" | "unsure" | "incorrect") => void;
}

export function DiseaseResult({ detection, uploadedImage, onFeedback }: DiseaseResultProps) {
  const { t } = useLanguage();
  const [feedbackGiven, setFeedbackGiven] = useState(false);

  const handleFeedback = (feedback: "correct" | "unsure" | "incorrect") => {
    setFeedbackGiven(true);
    onFeedback(feedback);
  };

  const severityConfig = {
    mild: { 
      color: "from-yellow-400 to-orange-400", 
      bgColor: "bg-yellow-500/10", 
      textColor: "text-yellow-700",
      icon: "🟡"
    },
    moderate: { 
      color: "from-orange-400 to-red-400", 
      bgColor: "bg-orange-500/10", 
      textColor: "text-orange-700",
      icon: "🟠"
    },
    severe: { 
      color: "from-red-500 to-red-600", 
      bgColor: "bg-red-500/10", 
      textColor: "text-red-700",
      icon: "🔴"
    },
  };

  const severity = severityConfig[detection.severity];

  return (
    <div className="space-y-8 scale-in">
      {/* Main Result Card */}
      <Card className="p-6 md:p-8 space-y-8 shadow-strong border-animated">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <div className="flex-1 space-y-6">
            {/* Header with animated icon */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-primary flex items-center justify-center flex-shrink-0 shadow-soft float">
                <Info className="w-6 h-6 text-primary-foreground" />
              </div>
              <div className="space-y-3 flex-1">
                <h3 className="text-2xl md:text-3xl font-bold text-gradient">
                  {detection.diseaseName}
                </h3>
                
                {/* Confidence Progress */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-medium text-muted-foreground">
                        {t("result.confidence")}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-primary">
                          {detection.confidence}%
                        </span>
                        <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                      </div>
                    </div>
                    <div className="relative">
                      <Progress 
                        value={detection.confidence} 
                        className="h-3 progress-bar bg-muted"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-primary/40 rounded-full animate-pulse"></div>
                    </div>
                  </div>

                  {/* Severity Badge */}
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-medium text-muted-foreground">
                      {t("result.severity")}:
                    </span>
                    <div className={`px-4 py-2 rounded-full bg-gradient-to-r ${severity.color} text-white text-base font-semibold shadow-soft relative overflow-hidden group`}>
                      <div className="absolute inset-0 bg-white/20 scale-0 group-hover:scale-100 transition-transform duration-300"></div>
                      <div className="relative z-10 flex items-center gap-2">
                        <span className="text-lg">{severity.icon}</span>
                        <span>{detection.severity.toUpperCase()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Uploaded Image */}
          <div className="w-full lg:w-64 h-64 rounded-2xl overflow-hidden border-2 border-primary/20 shadow-soft relative group">
            <img
              src={uploadedImage}
              alt="Uploaded leaf"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              data-testid="img-uploaded-leaf"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            <div className="absolute bottom-3 left-3 right-3">
              <div className="bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-lg text-sm font-medium">
                Your Upload
              </div>
            </div>
          </div>
        </div>

        {/* Comparison Section */}
        <div className="pt-6 border-t border-border/50">
          <h4 className="text-xl md:text-2xl font-semibold mb-6 text-center">
            Visual Comparison
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Healthy Leaf */}
            <div className="space-y-4 group">
              <div className="relative">
                <h5 className="text-lg font-semibold text-center mb-3 text-green-700 dark:text-green-400">
                  {t("result.healthy")}
                </h5>
                <div className="w-full h-56 rounded-2xl overflow-hidden border-2 border-green-200 dark:border-green-800 shadow-soft relative group-hover:shadow-strong transition-all duration-300">
                  <img
                    src={detection.healthyImage}
                    alt="Healthy leaf"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    data-testid="img-healthy-leaf"
                  />
                  <div className="absolute top-3 left-3">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold shadow-soft">
                      ✓
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-green-500/10 to-transparent" />
                </div>
              </div>
              <div className="text-center text-sm text-muted-foreground">
                Healthy leaf appearance
              </div>
            </div>

            {/* Infected Leaf */}
            <div className="space-y-4 group">
              <div className="relative">
                <h5 className="text-lg font-semibold text-center mb-3 text-red-700 dark:text-red-400">
                  {t("result.infected")}
                </h5>
                <div className="w-full h-56 rounded-2xl overflow-hidden border-2 border-red-200 dark:border-red-800 shadow-soft relative group-hover:shadow-strong transition-all duration-300">
                  <img
                    src={detection.diseaseImage}
                    alt="Infected leaf"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    data-testid="img-infected-leaf"
                  />
                  <div className="absolute top-3 left-3">
                    <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white font-bold shadow-soft">
                      ⚠
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-red-500/10 to-transparent" />
                </div>
              </div>
              <div className="text-center text-sm text-muted-foreground">
                Infected leaf symptoms
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Feedback Section */}
      {!feedbackGiven && (
        <Card className="p-6 md:p-8 border-animated shadow-soft slide-in-up">
          <div className="text-center space-y-6">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center float">
                <HelpCircle className="w-6 h-6 text-primary-foreground" />
              </div>
              <h4 className="text-xl md:text-2xl font-semibold">Was this detection accurate?</h4>
            </div>
            
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Your feedback helps us improve our AI model and provide better disease detection for all farmers.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
              <Button
                variant="outline"
                className="h-24 md:h-28 flex-col gap-3 text-base border-2 hover:border-green-500 hover:bg-green-50 dark:hover:bg-green-950/20 transition-all duration-300 interactive"
                onClick={() => handleFeedback("correct")}
                data-testid="button-feedback-correct"
              >
                <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7 text-green-600" />
                </div>
                <span className="font-semibold">{t("feedback.correct")}</span>
                <span className="text-xs text-muted-foreground">AI got it right</span>
              </Button>

              <Button
                variant="outline"
                className="h-24 md:h-28 flex-col gap-3 text-base border-2 hover:border-yellow-500 hover:bg-yellow-50 dark:hover:bg-yellow-950/20 transition-all duration-300 interactive"
                onClick={() => handleFeedback("unsure")}
                data-testid="button-feedback-unsure"
              >
                <div className="w-12 h-12 rounded-full bg-yellow-100 dark:bg-yellow-900/20 flex items-center justify-center">
                  <HelpCircle className="w-7 h-7 text-yellow-600" />
                </div>
                <span className="font-semibold">{t("feedback.unsure")}</span>
                <span className="text-xs text-muted-foreground">Not sure about result</span>
              </Button>

              <Button
                variant="outline"
                className="h-24 md:h-28 flex-col gap-3 text-base border-2 hover:border-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all duration-300 interactive"
                onClick={() => handleFeedback("incorrect")}
                data-testid="button-feedback-incorrect"
              >
                <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center">
                  <XCircle className="w-7 h-7 text-red-600" />
                </div>
                <span className="font-semibold">{t("feedback.incorrect")}</span>
                <span className="text-xs text-muted-foreground">AI made a mistake</span>
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Success message when feedback given */}
      {feedbackGiven && (
        <Card className="p-6 border-green-200 bg-green-50 dark:bg-green-950/20 dark:border-green-800 slide-in-up">
          <div className="flex items-center gap-3 text-green-700 dark:text-green-400">
            <CheckCircle2 className="w-6 h-6" />
            <span className="font-semibold">Thank you for your feedback!</span>
          </div>
        </Card>
      )}
    </div>
  );
}
