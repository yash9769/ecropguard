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

  const severityColor = {
    mild: "bg-yellow-500",
    moderate: "bg-orange-500",
    severe: "bg-destructive",
  };

  return (
    <div className="space-y-8">
      <Card className="p-6 md:p-8 space-y-6">
        <div className="flex flex-col md:flex-row gap-6 items-start">
          <div className="flex-1 space-y-4">
            <div className="flex items-start gap-3">
              <Info className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
              <div className="space-y-2 flex-1">
                <h3 className="text-2xl md:text-3xl font-semibold">
                  {detection.diseaseName}
                </h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-base text-muted-foreground">
                        {t("result.confidence")}:
                      </span>
                      <span className="text-lg font-semibold">
                        {detection.confidence}%
                      </span>
                    </div>
                    <Progress value={detection.confidence} className="h-2" />
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-base text-muted-foreground">
                      {t("result.severity")}:
                    </span>
                    <Badge
                      className={`${severityColor[detection.severity]} text-white text-base px-3 py-1`}
                    >
                      {detection.severity.toUpperCase()}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full md:w-48 h-48 rounded-md overflow-hidden border-2 border-border flex-shrink-0">
            <img
              src={uploadedImage}
              alt="Uploaded leaf"
              className="w-full h-full object-cover"
              data-testid="img-uploaded-leaf"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t">
          <div className="space-y-3">
            <h4 className="text-lg font-semibold text-center">{t("result.healthy")}</h4>
            <div className="w-full h-48 rounded-md overflow-hidden border-2 border-primary/20">
              <img
                src={detection.healthyImage}
                alt="Healthy leaf"
                className="w-full h-full object-cover"
                data-testid="img-healthy-leaf"
              />
            </div>
          </div>
          <div className="space-y-3">
            <h4 className="text-lg font-semibold text-center">{t("result.infected")}</h4>
            <div className="w-full h-48 rounded-md overflow-hidden border-2 border-destructive/20">
              <img
                src={detection.diseaseImage}
                alt="Infected leaf"
                className="w-full h-full object-cover"
                data-testid="img-infected-leaf"
              />
            </div>
          </div>
        </div>
      </Card>

      {!feedbackGiven && (
        <Card className="p-6">
          <h4 className="text-xl font-semibold mb-4 text-center">Was this detection accurate?</h4>
          <div className="grid grid-cols-3 gap-4">
            <Button
              variant="outline"
              className="h-20 md:h-24 flex-col gap-2 text-base"
              onClick={() => handleFeedback("correct")}
              data-testid="button-feedback-correct"
            >
              <CheckCircle2 className="w-8 h-8 text-primary" />
              {t("feedback.correct")}
            </Button>
            <Button
              variant="outline"
              className="h-20 md:h-24 flex-col gap-2 text-base"
              onClick={() => handleFeedback("unsure")}
              data-testid="button-feedback-unsure"
            >
              <HelpCircle className="w-8 h-8 text-yellow-500" />
              {t("feedback.unsure")}
            </Button>
            <Button
              variant="outline"
              className="h-20 md:h-24 flex-col gap-2 text-base"
              onClick={() => handleFeedback("incorrect")}
              data-testid="button-feedback-incorrect"
            >
              <XCircle className="w-8 h-8 text-destructive" />
              {t("feedback.incorrect")}
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}
