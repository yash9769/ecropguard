import { useLanguage } from "@/components/language-provider";
import { Mail, Phone, MapPin, Shield } from "lucide-react";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t bg-muted/30 py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">{t("app.title")}</h3>
            <p className="text-base text-muted-foreground">
              {t("app.tagline")}
            </p>
            <div className="flex gap-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="w-4 h-4 text-primary" />
                <span>Secure & Private</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-base text-muted-foreground">
              <li className="hover-elevate inline-block px-2 py-1 rounded-md">
                <a href="/" data-testid="link-footer-home">{t("nav.home")}</a>
              </li>
              <li className="hover-elevate inline-block px-2 py-1 rounded-md">
                <a href="#detect" data-testid="link-footer-detect">{t("nav.detect")}</a>
              </li>
              <li className="hover-elevate inline-block px-2 py-1 rounded-md">
                <a href="#expert" data-testid="link-footer-expert">{t("nav.expert")}</a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold">Contact</h3>
            <div className="space-y-3 text-base text-muted-foreground">
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-primary" />
                <span>support@ecropguard.in</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-primary" />
                <span>1800-XXX-XXXX</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary" />
                <span>Maharashtra, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t pt-6 text-center text-base text-muted-foreground">
          <p>© 2025 EcropGuard. All rights reserved. | Maharashtra Agriculture Department</p>
        </div>
      </div>
    </footer>
  );
}
