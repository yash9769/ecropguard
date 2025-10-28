import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/components/language-provider";
import { Camera, Upload, X, Sparkles, Image, Scan } from "lucide-react";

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
    <div className="w-full space-y-8">
      <div className="text-center space-y-4 slide-in-down">
        <h2 className="text-3xl md:text-5xl font-bold text-gradient">
          {t("upload.title")}
        </h2>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          Upload a clear photo of your crop leaf for AI-powered disease detection
        </p>
      </div>

      <Card
        className={`relative min-h-96 flex flex-col items-center justify-center p-8 border-2 border-dashed transition-all duration-500 ${
          dragActive 
            ? "border-primary bg-primary/5 scale-105 shadow-strong" 
            : "hover:border-primary/50 hover:shadow-soft"
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        data-testid="card-upload-zone"
      >
        {preview ? (
          <div className="relative w-full scale-in">
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 w-12 h-12 z-10 bg-black/50 hover:bg-black/70 text-white rounded-full backdrop-blur-sm transition-all duration-300 hover:scale-110"
              onClick={clearImage}
              data-testid="button-clear-image"
            >
              <X className="w-6 h-6" />
            </Button>
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src={preview}
                alt="Preview"
                className="w-full h-auto max-h-96 object-contain rounded-2xl"
                data-testid="img-preview"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="bg-black/50 backdrop-blur-sm text-white px-4 py-2 rounded-xl">
                  <p className="text-sm font-medium">Image selected successfully</p>
                  <p className="text-xs opacity-80">Click "Analyze Leaf" below to continue</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center space-y-6 slide-in-up">
            {/* Animated icons */}
            <div className="relative">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl bg-gradient-primary flex items-center justify-center mx-auto shadow-soft float">
                {dragActive ? (
                  <Scan className="w-12 h-12 md:w-16 md:h-16 text-primary-foreground animate-pulse" />
                ) : (
                  <Image className="w-12 h-12 md:w-16 md:h-16 text-primary-foreground" />
                )}
              </div>
              
              {/* Floating decorative elements */}
              <div className="absolute -top-2 -right-2">
                <Sparkles className="w-6 h-6 text-primary float-delayed" />
              </div>
              <div className="absolute -bottom-2 -left-2">
                <Upload className="w-4 h-4 text-primary/60 float" />
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xl md:text-2xl font-semibold">
                {dragActive ? "Drop your image here!" : t("upload.drag")}
              </p>
              <p className="text-base md:text-lg text-muted-foreground">
                Drag and drop an image, or use the buttons below
              </p>
            </div>

            {/* Upload tips */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto mt-8">
              <div className="bg-muted/30 rounded-xl p-4 text-center">
                <div className="text-2xl mb-2">📸</div>
                <div className="text-sm font-medium">Clear Image</div>
                <div className="text-xs text-muted-foreground">Good lighting</div>
              </div>
              <div className="bg-muted/30 rounded-xl p-4 text-center">
                <div className="text-2xl mb-2">🌿</div>
                <div className="text-sm font-medium">Leaf Focus</div>
                <div className="text-xs text-muted-foreground">Entire leaf visible</div>
              </div>
              <div className="bg-muted/30 rounded-xl p-4 text-center">
                <div className="text-2xl mb-2">🔍</div>
                <div className="text-sm font-medium">High Quality</div>
                <div className="text-xs text-muted-foreground">Sharp details</div>
              </div>
            </div>
          </div>
        )}
      </Card>

      {!preview && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-lg mx-auto">
          <Button
            size="lg"
            variant="outline"
            className="h-16 text-lg border-2 hover:border-primary hover:bg-primary/5 transition-all duration-300 interactive button-lift group"
            onClick={() => cameraInputRef.current?.click()}
            data-testid="button-take-photo"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Camera className="w-5 h-5 text-primary" />
              </div>
              <div className="text-left">
                <div className="font-semibold">{t("upload.take")}</div>
                <div className="text-xs text-muted-foreground">Use camera</div>
              </div>
            </div>
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="h-16 text-lg border-2 hover:border-primary hover:bg-primary/5 transition-all duration-300 interactive button-lift group"
            onClick={() => fileInputRef.current?.click()}
            data-testid="button-upload-image"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Upload className="w-5 h-5 text-primary" />
              </div>
              <div className="text-left">
                <div className="font-semibold">{t("upload.choose")}</div>
                <div className="text-xs text-muted-foreground">From gallery</div>
              </div>
            </div>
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
