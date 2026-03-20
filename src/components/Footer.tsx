import { Facebook, Linkedin, Twitter, Instagram, ArrowRight, Github, Youtube, FacebookIcon, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import logo1 from "@/assets/logo1.png";

const ClutchIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="26"
    height="26"
    viewBox="0 0 64 64"
    fill="currentColor"
  >
    <path d="M32 2C15.432 2 2 15.432 2 32s13.432 30 30 30 30-13.432 30-30S48.568 2 32 2zm0 10.8c10.6 0 19.2 8.6 19.2 19.2 0 2.2-.4 4.3-1 6.2l-7.4-4.3c.2-.6.2-1.3.2-1.9 0-6.1-4.9-11-11-11-6.1 0-11 4.9-11 11s4.9 11 11 11c3 0 5.7-1.2 7.7-3.1l7.4 4.3C44.1 47.6 38.4 51.2 32 51.2c-10.6 0-19.2-8.6-19.2-19.2S21.4 12.8 32 12.8z" />
  </svg>
);

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { name: "About Us", href: "/about" },
      { name: "Our Services", href: "/services" },
      { name: "Careers", href: "/careers" },
      { name: "Contact Us", href: "/contact" },
      { name: "Get Started", href: "/get-started" },
    ],
    solutions: [
      { name: "Real Estate", href: "/industries/real-estate" },
      { name: "Manufacturing", href: "/industries/manufacturing" },
      { name: "Retail & E-Commerce", href: "/industries/retail-ecommerce" },
      { name: "Pharma & Healthcare", href: "/industries/pharma-healthcare" },
      { name: "Spa & Salon", href: "/industries/salon-spa" },
    ]
  };

  return (
    <footer className="bg-primary text-primary-foreground py-20 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-secondary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          
          {/* Brand & Socials */}
          <div className="lg:col-span-4 space-y-6">
            <Link to="/" className="flex items-center gap-2 group">
              <img src={logo1} className="h-12 w-160" alt="ProcessIQ Logo" />
            </Link>
            <p className="text-primary-foreground/60 text-md leading-relaxed max-w-[280px]">
              An enterprise-grade collection of HRMS and CRM components, tailored for digital transformation and local compliance.
            </p>
            <div className="flex items-center gap-5 pt-2">
              {/* Instagram */}
              <a
                href="https://www.instagram.com/processiqtech/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/40 hover:text-secondary transition-colors"
              >
                <Instagram size={26} />
              </a>

              {/* Facebook */}
              <a
                href="https://www.facebook.com/processiqtech/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/40 hover:text-secondary transition-colors"
              >
                <FacebookIcon size={26} />
              </a>

              {/* Trustpilot */}
              <a
                href="https://www.trustpilot.com/review/processiqtech.com"
                target="_blank"
                rel="noopener noreferrer"
                className="opacity-40 hover:opacity-100 transition-opacity"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 48 48">
                  <path fill="#00b67a" d="M45.023,18.995H28.991L24.039,3.737l-4.968,15.259L3.039,18.98l12.984,9.44l-4.968,15.243 l12.984-9.424l12.968,9.424L32.055,28.42L45.023,18.995z" />
                  <path fill="#005128" d="M33.169,31.871l-1.114-3.451l-8.016,5.819L33.169,31.871z" />
                </svg>
              </a>

              {/* Clutch */}
              <a
                href="https://clutch.co/profile/processiq-tech"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/40 hover:text-secondary transition-colors"
                aria-label="Clutch"
              >
                <ClutchIcon />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 space-y-6">
            <h4 className="text-md font-bold text-white uppercase tracking-wider">Company</h4>
            <ul className="space-y-4">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="text-primary-foreground/50 hover:text-secondary text-md transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <h4 className="text-md font-bold text-white uppercase tracking-wider">Industries</h4>
            <ul className="space-y-4">
              {footerLinks.solutions.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="text-primary-foreground/50 hover:text-secondary text-md transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Section */}
          <div className="lg:col-span-4 space-y-8">
            <div className="space-y-4">
              <h4 className="text-md font-bold text-white uppercase tracking-wider">Subscribe to newsletter</h4>
              <div className="flex gap-2 max-w-sm">
                <Input 
                  type="email" 
                  placeholder="Your email..." 
                  className="h-11 bg-white/5 border-white/10 text-white placeholder:text-white/30 focus-visible:ring-1 focus-visible:ring-secondary"
                />
                <Button size="icon" className="h-11 w-11 shrink-0 bg-secondary text-white hover:bg-secondary/90">
                  <ArrowRight size={18} />
                </Button>
              </div>
            </div>

            {/* Contact Information */}
            <div className="pt-6 border-t border-white/5 space-y-4">
              
              <div className="space-y-3">
                <a href="tel:+12818748480" className="flex items-center gap-3 text-primary-foreground/50 hover:text-secondary transition-colors group">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                    <Phone size={16} />
                  </div>
                  <span className="text-sm">+1 281-874-8480</span>
                </a>
                <a href="mailto:info@processiqtech.com" className="flex items-center gap-3 text-primary-foreground/50 hover:text-secondary transition-colors group">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                    <Mail size={16} />
                  </div>
                  <span className="text-sm">info@processiqtech.com</span>
                </a>
                
              </div>
            </div>

            {/* Partner Logos Placeholder */}
            
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-center items-center gap-6">
          <div className="text-primary-foreground/40 text-[10px] uppercase tracking-[0.2em] font-medium">
            © {currentYear} ProcessIQ Tech. Digital Excellence.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;