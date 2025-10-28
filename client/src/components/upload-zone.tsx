import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/components/language-provider";
import { Camera, Upload, X } from "lucide-react";

interface UploadZoneProps {
  onImageSelect: (file: File) => void;
}

export function UploadZone({ onImageSelect }: UploadZoneProps) {
  const { t } = useLanguage();
  const [preview, setPreview] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      onImageSelect(file);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const clearImage = () => {
    setPreview(null);
  };

  return (
    <div className="w-full space-y-6">
      <h2 className="text-2xl md:text-4xl font-semibold text-center">
        {t("upload.title")}
      </h2>

      <Card
        className={`relative min-h-96 flex flex-col items-center justify-center p-8 border-2 border-dashed transition-colors ${
          dragActive ? "border-primary bg-accent" : ""
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        data-testid="card-upload-zone"
      >
        {preview ? (
          <div className="relative w-full">
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-2 right-2 w-10 h-10"
              onClick={clearImage}
              data-testid="button-clear-image"
            >
              <X className="w-5 h-5" />
            </Button>
            <img
              src={preview}
              alt="Preview"
              className="w-full h-auto max-h-96 object-contain rounded-md"
              data-testid="img-preview"
            />
          </div>
        ) : (
          <>
            <Upload className="w-20 h-20 text-muted-foreground mb-6" />
            <p className="text-lg text-muted-foreground text-center mb-8">
              {t("upload.drag")}
            </p>
          </>
        )}
      </Card>

      {!preview && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button
            size="lg"
            variant="outline"
            className="h-14 text-lg"
            onClick={() => cameraInputRef.current?.click()}
            data-testid="button-take-photo"
          >
            <Camera className="mr-3 h-6 w-6" />
            {t("upload.take")}
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-14 text-lg"
            onClick={() => fileInputRef.current?.click()}
            data-testid="button-upload-image"
          >
            <Upload className="mr-3 h-6 w-6" />
            {t("upload.choose")}
          </Button>
        </div>
      )}

      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={handleChange}
      />
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleChange}
      />
    </div>
  );
}
