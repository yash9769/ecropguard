import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useLanguage } from "@/components/language-provider";
import { UserCircle, Phone, MapPin, Sprout, FileText, Send } from "lucide-react";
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
        title: "Request Submitted",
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

  return (
    <Card className="p-6 md:p-8 max-w-4xl mx-auto">
      <h2 className="text-2xl md:text-4xl font-semibold mb-8 text-center">
        {t("expert.title")}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-lg font-semibold flex items-center gap-2">
            <UserCircle className="w-5 h-5" />
            {t("expert.name")}
          </Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="h-14 text-lg"
            required
            data-testid="input-name"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone" className="text-lg font-semibold flex items-center gap-2">
            <Phone className="w-5 h-5" />
            {t("expert.phone")}
          </Label>
          <Input
            id="phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="h-14 text-lg"
            required
            data-testid="input-phone"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="location" className="text-lg font-semibold flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            {t("expert.location")}
          </Label>
          <Input
            id="location"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            className="h-14 text-lg"
            placeholder="e.g., Pune, Nashik"
            required
            data-testid="input-location"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="crop" className="text-lg font-semibold flex items-center gap-2">
            <Sprout className="w-5 h-5" />
            {t("expert.crop")}
          </Label>
          <Input
            id="crop"
            value={formData.crop}
            onChange={(e) => setFormData({ ...formData, crop: e.target.value })}
            className="h-14 text-lg"
            placeholder="e.g., Blackgram, Chickpea"
            required
            data-testid="input-crop"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="issue" className="text-lg font-semibold flex items-center gap-2">
            <FileText className="w-5 h-5" />
            {t("expert.issue")}
          </Label>
          <Textarea
            id="issue"
            value={formData.issue}
            onChange={(e) => setFormData({ ...formData, issue: e.target.value })}
            className="min-h-32 text-lg resize-none"
            required
            data-testid="textarea-issue"
          />
        </div>

        <Button
          type="submit"
          size="lg"
          className="w-full h-16 text-xl font-semibold"
          disabled={isSubmitting}
          data-testid="button-submit-expert"
        >
          <Send className="mr-3 h-6 w-6" />
          {isSubmitting ? "Submitting..." : t("expert.submit")}
        </Button>
      </form>
    </Card>
  );
}
