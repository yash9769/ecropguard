import { Card } from "@/components/ui/card";
import { useLanguage } from "@/components/language-provider";
import { Scan, Users, Globe, MessageSquare } from "lucide-react";
import aiDetectionImg from "@assets/generated_images/AI_scanning_crop_leaf_illustration_d6ae8f79.png";
import expertConnectImg from "@assets/generated_images/Expert_consulting_with_farmer_photo_e7a844f3.png";
import communityImg from "@assets/generated_images/Farmers_using_mobile_technology_together_82fa380e.png";

export function FeaturesSection() {
  const { t } = useLanguage();

  const features = [
    {
      icon: Scan,
      title: t("feature.detect"),
      description: t("feature.detect.desc"),
      image: aiDetectionImg,
    },
    {
      icon: Users,
      title: t("feature.expert"),
      description: t("feature.expert.desc"),
      image: expertConnectImg,
    },
    {
      icon: Globe,
      title: t("feature.multilingual"),
      description: t("feature.multilingual.desc"),
      image: null,
    },
    {
      icon: MessageSquare,
      title: t("feature.community"),
      description: t("feature.community.desc"),
      image: communityImg,
    },
  ];

  return (
    <section className="py-12 md:py-20">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-12 md:mb-20">
          How EcropGuard Helps Farmers
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="p-6 md:p-8 space-y-6 hover-elevate"
              data-testid={`card-feature-${index}`}
            >
              {feature.image && (
                <div className="w-full h-48 rounded-md overflow-hidden">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-md bg-primary flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-6 h-6 md:w-8 md:h-8 text-primary-foreground" />
                </div>
                <div className="space-y-2 flex-1">
                  <h3 className="text-xl md:text-2xl font-semibold">{feature.title}</h3>
                  <p className="text-base md:text-lg text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
