import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Mail, 
  Phone, 
  MapPin, 
  MessageSquare, 
  Clock, 
  ShieldCheck, 
  Headset, 
  ArrowRight,
  Send,
  HelpCircle,
  Building2,
  ChevronDown,
  Globe,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import QueryForm from "@/components/QueryForm";

const OFFICES = [
  {
    type: "Head Office",
    city: "Islamabad",
    country: "Pakistan",
    flag: "🇵🇰",
    badge: "HQ",
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d212628.00!2d72.8!3d33.72!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbfd07891722f%3A0x6789f6c2e9e9c6b1!2sIslamabad%2C%20Pakistan!5e0!3m2!1sen!2s!4v1700000000001",
  },
  {
    type: "Branch Office",
    city: "Karachi",
    country: "Pakistan",
    flag: "🇵🇰",
    badge: "Branch",
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d462145.00!2d66.99!3d24.86!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e06651d4bbf%3A0x9cf92f44555a0c23!2sKarachi%2C%20Pakistan!5e0!3m2!1sen!2s!4v1700000000002",
  },
  {
    type: "Branch Office",
    city: "Lisbon",
    country: "Portugal",
    flag: "🇵🇹",
    badge: "Branch",
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d49647.00!2d-9.14!3d38.72!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd19331a61e4f33b%3A0x400ebbde49036d0!2sLisbon%2C%20Portugal!5e0!3m2!1sen!2s!4v1700000000003",
  },
  {
    type: "Branch Office",
    city: "Houston",
    country: "United States",
    flag: "🇺🇸",
    badge: "Branch",
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d221969.00!2d-95.37!3d29.76!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8640b8b4488d8501%3A0xca0d02def365053b!2sHouston%2C%20TX%2C%20USA!5e0!3m2!1sen!2s!4v1700000000004",
  },
  {
    type: "Branch Office",
    city: "Tokyo",
    country: "Japan",
    flag: "🇯🇵",
    badge: "Branch",
    mapSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d259347.00!2d139.69!3d35.68!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x605d1b87f02e57e7%3A0x2e01618b22571b89!2sTokyo%2C%20Japan!5e0!3m2!1sen!2s!4v1700000000005",
  },
];

const Contact = () => {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeOffice, setActiveOffice] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast({
      title: "Message Sent",
      description: "Our team will get back to you within 24 hours.",
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />

      {/* 1. ContactHero */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-primary">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(circle_at_100%_0%,hsl(var(--secondary))_0%,transparent_70%)]" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="font-display text-5xl md:text-7xl font-bold text-primary-foreground mb-6">
              Let's Start a <span className="text-secondary">Conversation</span>
            </h1>
            <p className="text-xl text-primary-foreground/60 leading-relaxed italic">
              Whether you're scaling a startup or optimizing an enterprise, our experts are here to guide your digital transformation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. QuickContactCards */}
      <section className="py-24 bg-background relative z-20 -mt-10">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Headset, title: "Sales Inquiry", email: "info@processiqtech.com", desc: "Consult our architects about your business needs." },
              { icon: ShieldCheck, title: "Support Hub", email: "info@processiqtech.com", desc: "24/7 technical assistance for existing clients." },
              { icon: MessageSquare, title: "General Info", email: "info@processiqtech.com", desc: "General queries about our platform and partnerships." }
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 rounded-[2.5rem] bg-card border border-border/50 hover:border-secondary/30 transition-all duration-500 shadow-xl group"
              >
                <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary mb-8 group-hover:scale-110 transition-transform">
                  <card.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4">{card.title}</h3>
                <p className="text-muted-foreground mb-6 text-sm">{card.desc}</p>
                <a href={`mailto:${card.email}`} className="text-secondary font-bold flex items-center gap-2 group-hover:gap-4 transition-all uppercase tracking-widest text-xs">
                  {card.email} <ArrowRight size={14} />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <QueryForm />

      {/* 4. Contact Info */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold mb-4">Get In Touch</h2>
            <p className="text-muted-foreground text-lg mb-6">
              Reach out through any of the channels below — we're always available.
            </p>
            <div className="w-20 h-1 bg-secondary mx-auto rounded-full" />
          </div>
          <div className="grid md:grid-cols-3 gap-12 max-w-4xl mx-auto">
            {[
              { icon: Mail,  label: "Email Us",     value: "info@processiqtech.com", desc: "We respond within 24 hours." },
              { icon: Phone, label: "Call Us",       value: "+1 281-874-8480",        desc: "Mon – Sat, 9AM – 6PM" },
              { icon: Clock, label: "Working Hours", value: "Mon – Sat",              desc: "9:00 AM – 6:00 PM" },
            ].map((item) => (
              <div
                key={item.label}
                className="space-y-4 p-8 rounded-3xl border border-secondary/10 bg-secondary/5 group hover:bg-secondary/10 transition-colors text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center mx-auto border border-secondary/20 group-hover:scale-110 transition-transform">
                  <item.icon size={24} className="text-secondary" />
                </div>
                <h4 className="text-lg font-bold text-secondary italic">{item.label}</h4>
                <p className="font-semibold text-foreground">{item.value}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQSection */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="text-center">
              <h2 className="font-display text-4xl font-bold mb-4 italic">
                Frequently Asked <span className="text-secondary">Questions</span>
              </h2>
              <p className="text-muted-foreground">Everything you need to know about starting with ProcessIQ.</p>
            </div>
            <div className="space-y-4">
              {[
                {
                  q: "Do you offer cloud and on-premise hosting options?",
                  a: "Yes, we offer both cloud-based and on-premise deployment options to suit your infrastructure preferences and data compliance requirements.",
                },
                {
                  q: "Do you integrate with third-party biometric machines?",
                  a: "Absolutely. We support all major brands like ZKTeco, Hikvision, and customized API integrations for older models.",
                },
                {
                  q: "Can the software be customized for our tax and payroll setup?",
                  a: "ProcessIQ is built to be fully configurable — tax brackets, payroll rules, and compliance reporting can all be tailored to your specific requirements.",
                },
                {
                  q: "Do you provide on-site training for staff?",
                  a: "Yes, our team provides comprehensive on-site training as part of our setup package, ensuring full platform adoption across your organization.",
                },
              ].map((faq, idx) => (
                <div key={idx} className="border border-border/50 rounded-2xl bg-card overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full p-6 flex justify-between items-center text-left hover:bg-secondary/5 transition-colors"
                  >
                    <span className="font-bold flex gap-3 items-center">
                      <HelpCircle size={18} className="text-secondary" /> {faq.q}
                    </span>
                    <ChevronDown
                      className={`text-secondary transform transition-transform ${openFaq === idx ? "rotate-180" : ""}`}
                    />
                  </button>
                  <AnimatePresence>
                    {openFaq === idx && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-6 pb-6 text-muted-foreground text-sm leading-relaxed"
                      >
                        {faq.a}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. FooterCTA */}
      <section className="py-24 bg-secondary text-secondary-foreground text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="font-display text-4xl md:text-6xl font-black mb-8">
            Ready to ProcessIQ your <br /> business operations?
          </h2>
          <div className="flex justify-center gap-6">
            <Button
              variant="default"
              className="bg-primary text-primary-foreground hover:bg-primary/90 h-16 px-12 text-lg rounded-2xl font-bold shadow-2xl"
            >
              Start Today
            </Button>
          </div>
        </div>
      </section>

      {/* 7. Global Presence Map */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">

          {/* Header */}
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-xs font-bold tracking-widest uppercase mb-4">
              <Globe size={14} /> Global Presence
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Our Offices <span className="text-secondary italic">Around the World</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Headquartered in Islamabad with branches across four continents — ProcessIQ is wherever you need us.
            </p>
            <div className="w-20 h-1 bg-secondary mx-auto rounded-full mt-6" />
          </div>

          <div className="grid lg:grid-cols-3 gap-8 items-start">

            {/* Left: Office Selector */}
            <div className="space-y-3">
              {OFFICES.map((office, i) => (
                <motion.button
                  key={office.city}
                  onClick={() => setActiveOffice(i)}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 flex items-center gap-4 group ${
                    activeOffice === i
                      ? "bg-primary border-primary shadow-xl"
                      : "bg-background border-border/50 hover:border-secondary/30 hover:bg-secondary/5"
                  }`}
                >
                  {/* Flag */}
                  <span className="text-3xl shrink-0">{office.flag}</span>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className={`text-base font-bold truncate ${activeOffice === i ? "text-primary-foreground" : "text-foreground"}`}>
                        {office.city}
                      </span>
                      {office.badge === "HQ" && (
                        <span className="px-2 py-0.5 rounded-full bg-secondary text-primary text-[10px] font-black uppercase tracking-wider shrink-0">
                          HQ
                        </span>
                      )}
                    </div>
                    <span className={`text-xs font-medium ${activeOffice === i ? "text-primary-foreground/60" : "text-muted-foreground"}`}>
                      {office.type} · {office.country}
                    </span>
                  </div>

                  {/* Pin icon */}
                  <MapPin
                    size={18}
                    className={`shrink-0 transition-colors ${activeOffice === i ? "text-secondary" : "text-muted-foreground/30 group-hover:text-secondary"}`}
                  />
                </motion.button>
              ))}
            </div>

            {/* Right: Map */}
            <div className="lg:col-span-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeOffice}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-[2.5rem] overflow-hidden border border-border/50 shadow-2xl"
                >
                  {/* Map header bar */}
                  <div className="bg-primary px-8 py-5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{OFFICES[activeOffice].flag}</span>
                      <div>
                        <p className="text-primary-foreground font-bold text-lg leading-tight">
                          {OFFICES[activeOffice].city}
                        </p>
                        <p className="text-primary-foreground/50 text-xs">
                          {OFFICES[activeOffice].type} · {OFFICES[activeOffice].country}
                        </p>
                      </div>
                    </div>
                    {OFFICES[activeOffice].badge === "HQ" && (
                      <span className="px-3 py-1 rounded-full bg-secondary text-primary text-xs font-black uppercase tracking-wider">
                        Head Office
                      </span>
                    )}
                  </div>

                  {/* Embedded Google Map */}
                  <iframe
                    src={OFFICES[activeOffice].mapSrc}
                    width="100%"
                    height="420"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`Map of ${OFFICES[activeOffice].city}`}
                    className="block"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;