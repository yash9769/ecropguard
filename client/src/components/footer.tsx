import { useLanguage } from "@/components/language-provider";
import { Mail, Phone, MapPin, Shield, Heart, Leaf, Sparkles } from "lucide-react";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative border-t bg-gradient-to-br from-muted/30 via-background to-muted/20 py-16 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
      <div className="absolute top-10 right-10 opacity-10">
        <Leaf className="w-16 h-16 text-primary float" />
      </div>
      <div className="absolute bottom-10 left-10 opacity-10">
        <Sparkles className="w-12 h-12 text-primary float-delayed" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="md:col-span-1 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center text-primary-foreground font-bold text-xl shadow-soft">
                E
              </div>
              <span className="text-2xl font-bold text-gradient">{t("app.title")}</span>
            </div>
            
            <p className="text-base text-muted-foreground leading-relaxed">
              {t("app.tagline")}
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
                  <Shield className="w-4 h-4 text-green-600" />
                </div>
                <span className="text-sm font-medium">Secure & Private</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center">
                  <Heart className="w-4 h-4 text-blue-600" />
                </div>
                <span className="text-sm font-medium">Farmer First</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <span>Quick Links</span>
              <div className="w-1 h-6 bg-primary rounded-full"></div>
            </h3>
            <ul className="space-y-3">
              <li>
                <a 
                  href="/" 
                  className="text-muted-foreground hover:text-primary transition-colors duration-300 flex items-center gap-2 group"
                  data-testid="link-footer-home"
                >
                  <span className="w-1 h-1 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Home
                </a>
              </li>
              <li>
                <a 
                  href="#detect" 
                  className="text-muted-foreground hover:text-primary transition-colors duration-300 flex items-center gap-2 group"
                  data-testid="link-footer-detect"
                >
                  <span className="w-1 h-1 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Disease Detection
                </a>
              </li>
              <li>
                <a 
                  href="#expert" 
                  className="text-muted-foreground hover:text-primary transition-colors duration-300 flex items-center gap-2 group"
                  data-testid="link-footer-expert"
                >
                  <span className="w-1 h-1 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  Expert Connect
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <span>Contact Us</span>
              <div className="w-1 h-6 bg-primary rounded-full"></div>
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3 group">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm font-medium">Email</div>
                  <div className="text-muted-foreground text-sm">support@ecropguard.in</div>
                </div>
              </div>
              
              <div className="flex items-start gap-3 group">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm font-medium">Phone</div>
                  <div className="text-muted-foreground text-sm">1800-XXX-XXXX</div>
                </div>
              </div>
              
              <div className="flex items-start gap-3 group">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm font-medium">Location</div>
                  <div className="text-muted-foreground text-sm">Maharashtra, India</div>
                </div>
              </div>
            </div>
          </div>

          {/* Newsletter/Subscribe */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <span>Stay Updated</span>
              <div className="w-1 h-6 bg-primary rounded-full"></div>
            </h3>
            
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Get the latest farming tips and crop health updates
              </p>
              
              <div className="space-y-3">
                <input 
                  type="email" 
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                />
                <button className="w-full bg-gradient-primary text-primary-foreground py-3 px-4 rounded-xl font-medium hover:shadow-lg transition-all duration-300 hover:scale-105">
                  Subscribe
                </button>
              </div>
            </div>

            {/* Trust indicators */}
            <div className="flex items-center gap-4 pt-4 border-t border-border/50">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">10K+</div>
                <div className="text-xs text-muted-foreground">Farmers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">95%</div>
                <div className="text-xs text-muted-foreground">Accuracy</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">24/7</div>
                <div className="text-xs text-muted-foreground">Support</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-border/50 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-sm text-muted-foreground">
              © 2025 EcropGuard. All rights reserved. | Maharashtra Agriculture Department
            </div>
            
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-primary transition-colors">Support</a>
            </div>
          </div>
          
          {/* Made with love badge */}
          <div className="flex items-center justify-center mt-6 pt-6 border-t border-border/30">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-500 animate-pulse" />
              <span>for Indian Farmers</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
