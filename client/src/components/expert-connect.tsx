import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useLanguage } from "@/components/language-provider";
import { UserCircle, Phone, MapPin, Sprout, FileText, Send, Users, Clock, Shield } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

export function ExpertConnect() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    location: "",
    crop: "",
    issue: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await apiRequest("POST", "/api/expert-connect", formData);

      toast({
        title: "Request Submitted Successfully!",
        description: "An expert will contact you within 24 hours.",
      });
      
      setFormData({ name: "", phone: "", location: "", crop: "", issue: "" });
    } catch (error) {
      console.error("Error submitting expert query:", error);
      toast({
        title: "Submission Failed",
        description: "Failed to submit your request. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const expertFeatures = [
    { icon: Users, text: "500+ Certified Experts" },
    { icon: Clock, text: "24/7 Support Available" },
    { icon: Shield, text: "Secure & Confidential" }
  ];

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center space-y-4 slide-in-down">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-soft float">
            <Users className="w-8 h-8 text-primary-foreground" />
          </div>
        </div>
        <h2 className="text-3xl md:text-5xl font-bold text-gradient">
          {t("expert.title")}
        </h2>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          Connect directly with agricultural experts for personalized crop disease consultation
        </p>
      </div>

      {/* Expert features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
        {expertFeatures.map((feature, index) => (
          <Card key={index} className="p-6 text-center border-animated card-hover">
            <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mx-auto mb-4 shadow-soft">
              <feature.icon className="w-6 h-6 text-primary-foreground" />
            </div>
            <h3 className="font-semibold text-lg mb-2">{feature.text}</h3>
          </Card>
        ))}
      </div>

      {/* Main form card */}
      <Card className="p-6 md:p-10 max-w-4xl mx-auto shadow-strong border-animated">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Personal Information */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <UserCircle className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Personal Information</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <Label htmlFor="name" className="text-lg font-semibold flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs text-primary font-bold">1</span>
                  {t("expert.name")}
                </Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="h-14 text-lg border-2 focus:border-primary transition-colors"
                  required
                  data-testid="input-name"
                  placeholder="Enter your full name"
                />
              </div>

              <div className="space-y-3">
                <Label htmlFor="phone" className="text-lg font-semibold flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs text-primary font-bold">2</span>
                  {t("expert.phone")}
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="h-14 text-lg border-2 focus:border-primary transition-colors"
                  required
                  data-testid="input-phone"
                  placeholder="10-digit mobile number"
                />
              </div>
            </div>

            <div className="space-y-3">
              <Label htmlFor="location" className="text-lg font-semibold flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs text-primary font-bold">3</span>
                {t("expert.location")}
              </Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="h-14 text-lg border-2 focus:border-primary transition-colors"
                required
                data-testid="input-location"
                placeholder="e.g., Pune, Nashik, Aurangabad"
              />
            </div>
          </div>

          {/* Crop Information */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
                <Sprout className="w-5 h-5 text-green-600" />
              </div>
              <h3 className="text-xl font-bold">Crop Information</h3>
            </div>

            <div className="space-y-3">
              <Label htmlFor="crop" className="text-lg font-semibold flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center text-xs text-green-600 font-bold">4</span>
                {t("expert.crop")}
              </Label>
              <Input
                id="crop"
                value={formData.crop}
                onChange={(e) => setFormData({ ...formData, crop: e.target.value })}
                className="h-14 text-lg border-2 focus:border-green-500 transition-colors"
                required
                data-testid="input-crop"
                placeholder="e.g., Blackgram, Chickpea, Cotton, Sugarcane"
              />
            </div>

            <div className="space-y-3">
              <Label htmlFor="issue" className="text-lg font-semibold flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-orange-100 dark:bg-orange-900/20 flex items-center justify-center text-xs text-orange-600 font-bold">5</span>
                {t("expert.issue")}
              </Label>
              <Textarea
                id="issue"
                value={formData.issue}
                onChange={(e) => setFormData({ ...formData, issue: e.target.value })}
                className="min-h-32 text-lg border-2 focus:border-orange-500 transition-colors resize-none"
                required
                data-testid="textarea-issue"
                placeholder="Describe your crop issue in detail: symptoms observed, when they started, affected area, etc."
              />
            </div>
          </div>

          {/* Submit button */}
          <div className="pt-6">
            <Button
              type="submit"
              size="lg"
              className="w-full h-16 text-xl font-semibold relative overflow-hidden border-animated button-lift group bg-gradient-primary hover:shadow-strong transition-all duration-300"
              disabled={isSubmitting}
              data-testid="button-submit-expert"
            >
              <div className="absolute inset-0 bg-white/20 scale-0 group-hover:scale-100 transition-transform duration-300 rounded-inherit" />
              <div className="relative z-10 flex items-center justify-center gap-3">
                <Send className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                {isSubmitting ? (
                  <>
                    <div className="spinner">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"></div>
                    </div>
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <span>{t("expert.submit")}</span>
                    <div className="w-2 h-2 bg-white rounded-full animate-ping"></div>
                  </>
                )}
              </div>
            </Button>
          </div>
        </form>

        {/* Trust indicators */}
        <div className="mt-8 pt-8 border-t border-border/50">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-sm text-muted-foreground">
              Your information is secure and will only be shared with certified agricultural experts
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-green-500" />
                <span className="text-sm font-medium">Secure</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-500" />
                <span className="text-sm font-medium">Quick Response</span>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
