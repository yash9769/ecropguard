import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLanguage } from "@/components/language-provider";
import { Download, Droplet, Leaf, Sprout, CheckCircle2 } from "lucide-react";
import type { DiseaseDetection } from "./disease-result";

interface RemedyGuideProps {
  detection: DiseaseDetection;
}

export function RemedyGuide({ detection }: RemedyGuideProps) {
  const { t } = useLanguage();

  const handleDownload = () => {
    console.log("Download guide clicked");
  };

  return (
    <Card className="p-6 md:p-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h3 className="text-2xl md:text-3xl font-semibold">{t("remedy.title")}</h3>
        <Button
          size="lg"
          className="h-14 text-lg"
          onClick={handleDownload}
          data-testid="button-download-guide"
        >
          <Download className="mr-2 h-5 w-5" />
          {t("remedy.download")}
        </Button>
      </div>

      <Tabs defaultValue="chemical" className="w-full">
        <TabsList className="grid w-full grid-cols-3 h-14">
          <TabsTrigger value="chemical" className="text-base" data-testid="tab-chemical">
            <Droplet className="mr-2 h-5 w-5" />
            {t("remedy.chemical")}
          </TabsTrigger>
          <TabsTrigger value="organic" className="text-base" data-testid="tab-organic">
            <Leaf className="mr-2 h-5 w-5" />
            {t("remedy.organic")}
          </TabsTrigger>
          <TabsTrigger value="cultural" className="text-base" data-testid="tab-cultural">
            <Sprout className="mr-2 h-5 w-5" />
            {t("remedy.cultural")}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="chemical" className="mt-6 space-y-4">
          {detection.treatment.chemical.map((item, index) => (
            <Card key={index} className="p-4 hover-elevate">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold flex-shrink-0">
                  {index + 1}
                </div>
                <p className="text-lg flex-1">{item}</p>
              </div>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="organic" className="mt-6 space-y-4">
          {detection.treatment.organic.map((item, index) => (
            <Card key={index} className="p-4 hover-elevate">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold flex-shrink-0">
                  {index + 1}
                </div>
                <p className="text-lg flex-1">{item}</p>
              </div>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="cultural" className="mt-6 space-y-4">
          {detection.treatment.cultural.map((item, index) => (
            <Card key={index} className="p-4 hover-elevate">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold flex-shrink-0">
                  {index + 1}
                </div>
                <p className="text-lg flex-1">{item}</p>
              </div>
            </Card>
          ))}
        </TabsContent>
      </Tabs>

      <Card className="p-6 bg-accent">
        <h4 className="text-xl font-semibold mb-4">Prevention Tips</h4>
        <div className="space-y-3">
          {detection.prevention.map((tip, index) => (
            <div key={index} className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
              <p className="text-base">{tip}</p>
            </div>
          ))}
        </div>
      </Card>
    </Card>
  );
}
