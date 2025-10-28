import { DiseaseResult } from "../disease-result";
import { LanguageProvider } from "../language-provider";

export default function DiseaseResultExample() {
  const mockDetection = {
    diseaseName: "Fusarium Wilt",
    confidence: 87,
    severity: "moderate" as const,
    diseaseImage: "https://placehold.co/400x300/dc2626/white?text=Infected+Leaf",
    healthyImage: "https://placehold.co/400x300/22c55e/white?text=Healthy+Leaf",
    uploadedImage: "https://placehold.co/400x300/64748b/white?text=Uploaded+Image",
    symptoms: ["Yellowing of leaves", "Wilting of plant", "Brown spots"],
    prevention: ["Use disease-free seeds", "Crop rotation", "Proper drainage"],
    treatment: {
      chemical: ["Carbendazim 50% WP", "Mancozeb 75% WP"],
      organic: ["Neem oil spray", "Trichoderma application"],
      cultural: ["Remove infected plants", "Deep plowing", "Avoid waterlogging"],
    },
  };

  return (
    <LanguageProvider>
      <div className="p-8 max-w-6xl mx-auto">
        <DiseaseResult
          detection={mockDetection}
          uploadedImage={mockDetection.uploadedImage}
          onFeedback={(feedback) => console.log("Feedback:", feedback)}
        />
      </div>
    </LanguageProvider>
  );
}
