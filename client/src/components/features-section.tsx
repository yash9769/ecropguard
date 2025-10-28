import { Card } from "@/components/ui/card";
import { useLanguage } from "@/components/language-provider";
import { Scan, Users, Globe, MessageSquare, ArrowRight, Zap, Shield, Heart } from "lucide-react";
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
      color: "from-blue-500 to-cyan-500",
      stats: "95% Accuracy"
    },
    {
      icon: Users,
      title: t("feature.expert"),
      description: t("feature.expert.desc"),
      image: expertConnectImg,
      color: "from-purple-500 to-pink-500",
      stats: "500+ Experts"
    },
    {
      icon: Globe,
      title: t("feature.multilingual"),
      description: t("feature.multilingual.desc"),
      image: null,
      color: "from-green-500 to-emerald-500",
      stats: "3 Languages"
    },
    {
      icon: MessageSquare,
      title: t("feature.community"),
      description: t("feature.community.desc"),
      image: communityImg,
      color: "from-orange-500 to-red-500",
      stats: "10K+ Farmers"
    },
  ];

  return (
    <section className="py-12 md:py-20 gradient-bg">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 md:mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-gradient mb-4 slide-in-down">
            How EcropGuard Helps Farmers
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto slide-in-up">
            Revolutionary AI-powered solutions designed specifically for Indian farmers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className={`p-6 md:p-8 space-y-6 card-hover border-animated group relative overflow-hidden ${
                index % 2 === 0 ? 'slide-in-left' : 'slide-in-right'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
              data-testid={`card-feature-${index}`}
            >
              {/* Background gradient accent */}
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${feature.color} opacity-10 rounded-full transform translate-x-16 -translate-y-16 group-hover:scale-150 transition-transform duration-500`} />
              
              {feature.image && (
                <div className="w-full h-48 rounded-xl overflow-hidden relative group">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>
              )}
              
              <div className="flex items-start gap-6 relative z-10">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center flex-shrink-0 shadow-soft group-hover:shadow-strong transition-all duration-300 group-hover:scale-110`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                
                <div className="space-y-3 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl md:text-2xl font-semibold group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <ArrowRight className="w-5 h-5 text-primary opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                  </div>
                  
                  <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                  
                  {/* Stats badge */}
                  <div className="flex items-center gap-2">
                    <div className={`px-3 py-1 rounded-full bg-gradient-to-r ${feature.color} text-white text-sm font-medium`}>
                      {feature.stats}
                    </div>
                  </div>
                </div>
              </div>

              {/* Hover effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Card>
          ))}
        </div>

        {/* Bottom CTA section */}
        <div className="mt-16 text-center">
          <div className="glass rounded-2xl p-8 max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-4 mb-4">
              <Zap className="w-8 h-8 text-primary float" />
              <h3 className="text-2xl md:text-3xl font-bold">Ready to Transform Your Farming?</h3>
              <Heart className="w-8 h-8 text-red-500 float-delayed" />
            </div>
            <p className="text-lg text-muted-foreground mb-6">
              Join thousands of farmers already using EcropGuard to protect their crops and increase yields
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-green-500" />
                <span>Secure & Private</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-500" />
                <span>Expert Support</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-purple-500" />
                <span>Works Offline</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
