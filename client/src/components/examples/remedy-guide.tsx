import { RemedyGuide } from "../remedy-guide";
import { LanguageProvider } from "../language-provider";

export default function RemedyGuideExample() {
  const mockDetection = {
    diseaseName: "Fusarium Wilt",
    confidence: 87,
    severity: "moderate" as const,
    diseaseImage: "https://placehold.co/400x300",
    healthyImage: "https://placehold.co/400x300",
    symptoms: ["Yellowing of leaves", "Wilting of plant", "Brown spots"],
    prevention: [
      "Use disease-free seeds from certified sources",
      "Practice crop rotation with non-host crops",
      "Ensure proper field drainage to avoid waterlogging",
      "Apply organic matter to improve soil health",
    ],
    treatment: {
      chemical: [
        "Apply Carbendazim 50% WP @ 1g/liter as soil drench",
        "Use Mancozeb 75% WP @ 2.5g/liter as foliar spray",
        "Spray Copper oxychloride 50% WP @ 3g/liter every 10 days",
      ],
      organic: [
        "Apply Neem oil 0.3% @ 5ml/liter as foliar spray",
        "Use Trichoderma viride @ 4g/kg seeds for seed treatment",
        "Apply vermicompost enriched with beneficial microbes",
      ],
      cultural: [
        "Remove and destroy infected plants immediately",
        "Deep plow the field in summer to expose soil pathogens",
        "Avoid waterlogging and maintain proper drainage",
        "Use resistant varieties if available in your area",
      ],
    },
  };

  return (
    <LanguageProvider>
      <div className="p-8 max-w-4xl mx-auto">
        <RemedyGuide detection={mockDetection} />
      </div>
    </LanguageProvider>
  );
}
