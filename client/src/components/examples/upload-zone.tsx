import { UploadZone } from "../upload-zone";
import { LanguageProvider } from "../language-provider";

export default function UploadZoneExample() {
  return (
    <LanguageProvider>
      <div className="p-8 max-w-4xl mx-auto">
        <UploadZone onImageSelect={(file) => console.log("Image selected:", file.name)} />
      </div>
    </LanguageProvider>
  );
}
