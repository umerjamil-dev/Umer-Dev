import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle2,
  ArrowRight,
  AlertTriangle,
  TrendingUp,
  ShieldCheck,
  Cpu,
  Search,
  Settings,
  Users,
  Repeat,
  ChevronRight,
  CalendarDays,
  Bell,
  CreditCard,
  BarChart3,
  Cloud,
  Headset,
  Scissors,
  Sparkles,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import QueryForm from "@/components/QueryForm";
import Footer from "@/components/Footer";
import { industries } from "@/data/industries";
import GetStartedModal from "@/components/GetStartedModal";

// ── Generic industry images ────────────────────────────────────────────────
import realestateImg    from "@/assets/industry-realestate.jpg";
import salonImg         from "@/assets/industry-salon.jpg";
import callcenterImg    from "@/assets/industry-callcenter.jpg";
import manufacturingImg from "@/assets/industry-manufacturing.jpg";
import pharmaImg        from "@/assets/industry-pharma.jpg";
import educationImg     from "@/assets/industry-education.jpg";
import retailImg        from "@/assets/industry-retail.jpg";
import logisticsImg     from "@/assets/industry-logistics.jpg";

// ── Salon & Spa rich images (from uploaded document) ──────────────────────
import spaHero      from "@/assets/spa-image1.jpeg";   // salon owner + booking dashboard
import spaDash      from "@/assets/spa-image2.png";    // analytics dashboard laptop
import spaCal       from "@/assets/spa-image3.jpeg";   // booking calendar UI
import spaInterior  from "@/assets/spa-image5.jpeg";   // luxury spa interior
import spaReception from "@/assets/spa-image6.jpeg";   // salon reception desk
import spaTeam      from "@/assets/spa-image7.jpeg";   // team at laptops
import spaTablet    from "@/assets/spa-image8.png";    // staff showing tablet to client
import spaPos       from "@/assets/spa-image9.png";    // salon POS dashboard

const imageMap: Record<string, string> = {
  "real-estate":          realestateImg,
  "salon-spa":            salonImg,
  "call-centers":         callcenterImg,
  "manufacturing":        manufacturingImg,
  "pharma-healthcare":    pharmaImg,
  "education":            educationImg,
  "retail-ecommerce":     retailImg,
  "logistics-distribution": logisticsImg,
};

const FRAMEWORK_ICONS = [Search, Settings, Users, TrendingUp];

// ── Salon-specific module data ─────────────────────────────────────────────
const SALON_MODULES = [
  {
    icon: CalendarDays,
    title: "Appointment Management",
    img: spaCal,
    features: [
      "Drag & drop booking calendar",
      "Avoid double bookings automatically",
      "Track daily staff schedules at a glance",
      "Walk-in and phone booking support",
    ],
    desc: "Managing a busy salon calendar manually leads to double bookings, missed appointments, and stressed staff. ProcessIQ's drag-and-drop scheduling calendar gives you a live, colour-coded view of every stylist's day — allowing you to move, reschedule, or add appointments in seconds. Every slot is protected against double booking, and your receptionist always knows exactly who is coming in and when.",
  },
  {
    icon: Users,
    title: "Client Management",
    img: spaTablet,
    features: [
      "Full customer profiles & visit history",
      "Service notes and preferences saved",
      "Allergies and skin type records",
      "Personalised client experience every time",
    ],
    desc: "Your clients want to feel known not just served. ProcessIQ builds a rich profile for every customer: their visit history, preferred stylists, products they love, and any special notes your staff should remember. When a client walks in, your team already knows their story. That personal touch is what turns a first-time visitor into a loyal, returning customer who refers their friends.",
  },
  {
    icon: Bell,
    title: "Online Booking & Reminders",
    img: spaHero,
    features: [
      "Clients book 24/7 from your website",
      "Mobile-friendly booking system",
      "Automated WhatsApp & SMS reminders",
      "Reduce no-shows by up to 60%",
    ],
    desc: "Your salon doesn't stop taking bookings when you close for the night. ProcessIQ's online booking system lets clients book appointments around the clock from your website or a direct link even from WhatsApp. Once booked, automated reminders are sent 24 hours and 1 hour before each appointment, dramatically reducing no-shows without any manual effort from your team.",
  },
  {
    icon: CreditCard,
    title: "Billing & POS",
    img: spaPos,
    features: [
      "Fast invoice generation in one click",
      "Track service and product sales",
      "Secure payment management",
      "Staff commission calculations",
    ],
    desc: "Billing a client shouldn't slow down your front desk. ProcessIQ generates professional invoices instantly at checkout — combining services rendered, products sold, and any applicable discounts or loyalty redemptions into a single clean bill. All payment records are stored automatically, giving you a complete financial picture of your business at any time.",
  },
  {
    icon: BarChart3,
    title: "Business Analytics",
    img: spaDash,
    features: [
      "Real-time revenue & sales reports",
      "Best-performing services & staff",
      "Monthly growth comparisons",
      "Exportable reports for your records",
    ],
    desc: "Growing a salon means making decisions based on data, not gut feel. ProcessIQ's analytics dashboard shows you which services are most profitable, which staff members are generating the most revenue, and how your business is trending month over month. You can see peak booking hours, most loyal customers, and product inventory performance — all in real time.",
  },
];

const SALON_TARGETS = [
  { label: "Beauty Salons",         icon: Scissors  },
  { label: "Hair Studios",          icon: Sparkles  },
  { label: "Nail Salons",           icon: Star      },
  { label: "Spa & Wellness Centers",icon: Sparkles  },
  { label: "Skin Clinics",          icon: ShieldCheck },
  { label: "Massage Centers",       icon: Star      },
];

const SALON_WHY = [
  { icon: Cloud,      title: "Cloud-Based Access",  desc: "Log in from any device, anywhere — your data is always up to date across all your branches." },
  { icon: ShieldCheck, title: "Secure Client Data", desc: "Role-based access controls and encrypted storage keep every client record safe and private." },
  { icon: BarChart3,  title: "Real-Time Reports",   desc: "Live dashboards and exportable reports give you a clear financial picture at any moment." },
  { icon: Headset,    title: "Dedicated Support",   desc: "Our support team is available whenever you need help — onboarding, training, or troubleshooting." },
];

// ═══════════════════════════════════════════════════════════════════════════
//  PAGE COMPONENT
// ═══════════════════════════════════════════════════════════════════════════
const IndustryPage = () => {
  const { slug } = useParams();
  const industry = industries.find((i) => i.slug === slug);
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (!industry) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-2xl font-bold mb-4">Industry Not Found</h1>
          <Link to="/"><Button>Back to Home</Button></Link>
        </div>
      </div>
    );
  }

  const Icon = industry.icon;
  const img  = imageMap[industry.slug];
  const isSalon = slug === "salon-spa";

  // ─────────────────────────────────────────────────────────────────────────
  //  SALON & SPA — rich dedicated layout
  // ─────────────────────────────────────────────────────────────────────────
  if (isSalon) {
    return (
      <div className="min-h-screen bg-background text-foreground font-sans">
        <Navbar />

        {/* ── Hero ── */}
        <section className="relative pt-32 pb-24 overflow-hidden bg-primary">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(circle_at_100%_0%,hsl(var(--secondary))_0%,transparent_70%)]" />
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <Link to="/" className="inline-flex items-center gap-2 text-primary-foreground/40 hover:text-secondary transition-all mb-12 text-sm font-bold tracking-widest uppercase">
              <ArrowLeft size={16} className="text-secondary" /> Home / Salon & Spa
            </Link>
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="space-y-8">
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-[1.5rem] bg-secondary/20 border border-secondary/30 flex items-center justify-center">
                      <Scissors size={32} className="text-secondary" strokeWidth={1.5} />
                    </div>
                    <span className="px-3 py-1 bg-secondary text-primary text-[10px] font-black uppercase tracking-[0.2em] rounded-md">Enterprise Solution</span>
                  </div>
                  <h1 className="font-display text-4xl md:text-6xl font-black text-primary-foreground tracking-tight leading-tight mb-6">
                    Spa & Salon <br/><span className="text-secondary">CRM Software</span>
                  </h1>
                  <p className="text-xl text-primary-foreground/70 leading-relaxed">
                    Smart management for modern beauty businesses. Manage appointments, clients, staff, payments, and marketing all from one simple dashboard.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  {["Easy Scheduling", "Client Profiles", "Auto Reminders", "Billing & POS", "Analytics"].map((tag) => (
                    <span key={tag} className="px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-bold">{tag}</span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-4">
                  <Link to="/get-started">
                    <Button size="lg" variant="secondary" className="h-14 px-8 text-base font-bold rounded-2xl shadow-xl shadow-secondary/10">
                      Book Free Demo <ArrowRight size={18} className="ml-2" />
                    </Button>
                  </Link>
                  <Link to="/services">
                    <Button size="lg" variant="outline" className="h-14 px-8 text-base text-black font-bold border-primary-foreground/20 hover:bg-primary-foreground/10">
                      View All Features
                    </Button>
                  </Link>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.2 }} className="relative">
                <div className="absolute -inset-4 bg-secondary/10 rounded-[3rem] blur-2xl" />
                <img src={spaHero} alt="Salon owner with booking dashboard" className="relative z-10 rounded-[2.5rem] shadow-2xl w-full object-cover" />
              </motion.div>
            </div>
          </div>
        </section>

        <GetStartedModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

        {/* ── Overview + Stats ── */}
        <section className="py-24 bg-card">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-6">
                <span className="text-secondary font-black tracking-[0.3em] uppercase text-xs">Platform Overview</span>
                <h2 className="font-display text-4xl md:text-5xl font-black text-primary leading-tight">
                  Run Your Salon Like a <span className="text-secondary italic">Premium Brand</span>
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Behind every great salon experience is an invisible system running flawlessly. Too many beauty businesses still rely on paper appointment books, WhatsApp group chats, and manual cash registers losing time, revenue, and clients every single day.
                </p>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  ProcessIQ's Spa & Salon CRM replaces all of that with a single, elegant platform. From the moment a client books online to the moment they leave with their loyalty points added, every step is tracked, automated, and optimised so your team can focus entirely on delivering exceptional service.
                </p>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Whether you run a single-chair studio or a multi-branch spa empire, ProcessIQ scales with you bringing enterprise-grade technology to every beauty business, at a price that makes sense.
                </p>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="grid grid-cols-2 gap-4">
                {industry.stats.map((s, i) => (
                  <motion.div key={s.label} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                    className="p-8 rounded-[2rem] bg-background border border-border/50 hover:border-secondary/30 text-center group transition-colors"
                  >
                    <div className="font-display text-4xl md:text-5xl font-black text-secondary mb-2 group-hover:scale-110 transition-transform inline-block">{s.val}</div>
                    <div className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground">{s.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── Interior cinematic break ── */}
        <section className="relative h-[480px] overflow-hidden">
          <img src={spaInterior} alt="Luxury spa interior" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/40 to-transparent" />
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-4">
              <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="max-w-xl space-y-4">
                <span className="text-secondary font-black tracking-[0.3em] uppercase text-xs">Designed For</span>
                <h2 className="font-display text-4xl md:text-5xl font-black text-primary-foreground leading-tight">
                  Every Kind of Beauty Business
                </h2>
                <p className="text-primary-foreground/70 text-lg leading-relaxed">
                  From a boutique nail salon to a multi-room spa resort ProcessIQ is built to handle the full complexity of the beauty and wellness industry.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── Target businesses ── */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap justify-center gap-4">
              {SALON_TARGETS.map((biz, i) => (
                <motion.div key={biz.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                  className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-card border border-border/50 hover:border-secondary/40 hover:bg-secondary/5 transition-all group"
                >
                  <div className="w-9 h-9 rounded-xl bg-secondary/10 flex items-center justify-center group-hover:bg-secondary group-hover:scale-110 transition-all">
                    <biz.icon size={18} className="text-secondary group-hover:text-primary transition-colors" />
                  </div>
                  <span className="font-bold text-sm text-foreground">{biz.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Module sections (alternating) ── */}
        {SALON_MODULES.map((mod, i) => (
          <section key={mod.title} className={`py-24 ${i % 2 === 0 ? "bg-card" : "bg-background"}`}>
            <div className="container mx-auto px-4">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                <motion.div
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className={`space-y-6 ${i % 2 !== 0 ? "lg:order-2" : ""}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-secondary/10 border border-secondary/20 flex items-center justify-center">
                      <mod.icon size={24} className="text-secondary" />
                    </div>
                    <span className="text-secondary font-black tracking-[0.3em] uppercase text-xs">Core Module</span>
                  </div>
                  <h2 className="font-display text-3xl md:text-5xl font-black text-primary leading-tight">{mod.title}</h2>
                  <p className="text-muted-foreground text-lg leading-relaxed">{mod.desc}</p>
                  <ul className="space-y-3 pt-2">
                    {mod.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <CheckCircle2 size={18} className="text-secondary shrink-0 mt-0.5" />
                        <span className="text-sm font-semibold text-foreground">{f}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className={`relative group ${i % 2 !== 0 ? "lg:order-1" : ""}`}
                >
                  <div className="absolute -inset-4 bg-secondary/5 rounded-[3rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  <img src={mod.img} alt={mod.title} className="relative z-10 rounded-[2.5rem] shadow-2xl w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
                </motion.div>
              </div>
            </div>
          </section>
        ))}

        {/* ── Reception image break ── */}
        <section className="relative h-[400px] overflow-hidden">
          <img src={spaReception} alt="Modern salon reception" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-l from-primary/80 via-primary/40 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-end">
            <div className="container mx-auto px-4 flex justify-end">
              <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="max-w-xl space-y-4 text-right">
                <h2 className="font-display text-4xl font-black text-primary-foreground leading-tight">
                  Upgrade from Manual Systems to <span className="text-secondary italic">Smart Technology</span>
                </h2>
                <p className="text-primary-foreground/70 text-lg">
                  Your front desk deserves better than paper and WhatsApp. ProcessIQ gives your reception the tools to handle any volume beautifully.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── Why Choose + team image ── */}
        <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
          <div className="absolute inset-0 opacity-5 pointer-events-none">
            <div className="absolute top-0 right-0 w-96 h-96 bg-secondary rounded-full blur-[120px]" />
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-10">
                <div className="space-y-4">
                  <span className="text-secondary font-black tracking-[0.3em] uppercase text-xs">Platform Advantages</span>
                  <h2 className="font-display text-4xl md:text-5xl font-black leading-tight">
                    Why Salons Choose <span className="text-secondary italic">ProcessIQ</span>
                  </h2>
                  <p className="text-primary-foreground/60 text-lg leading-relaxed">
                    We built ProcessIQ after speaking directly with salon owners and spa managers about what was holding their businesses back. The result is a platform that solves real problems not hypothetical ones.
                  </p>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  {SALON_WHY.map((item, i) => (
                    <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                      className="p-6 rounded-[2rem] bg-primary-foreground/5 border border-primary-foreground/10 hover:bg-primary-foreground/10 transition-all group"
                    >
                      <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <item.icon size={22} className="text-secondary" />
                      </div>
                      <h4 className="font-bold text-base mb-2">{item.title}</h4>
                      <p className="text-primary-foreground/40 text-xs leading-relaxed">{item.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="relative group">
                <div className="absolute -inset-4 bg-secondary/10 rounded-[3rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <img src={spaTeam} alt="ProcessIQ support team" className="relative z-10 rounded-[2.5rem] shadow-2xl w-full object-cover group-hover:scale-[1.02] transition-transform duration-700" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── Final CTA ── */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <motion.div whileHover={{ scale: 1.01 }} className="p-12 md:p-20 rounded-[4rem] bg-secondary text-secondary-foreground text-center relative overflow-hidden shadow-2xl">
              <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-[100px]" />
              <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-accent/20 rounded-full blur-[100px]" />
              <h2 className="font-display text-4xl md:text-6xl font-black mb-6 relative z-10">
                Start Managing Your Salon Smarter
              </h2>
              <p className="text-xl opacity-80 mb-10 max-w-2xl mx-auto relative z-10 leading-relaxed">
                Save time, reduce missed appointments, improve client experience, and grow your salon revenue with smart technology built for beauty businesses.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
                <Link to="/get-started">
                  <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 h-16 px-12 text-xl rounded-2xl gap-2 font-bold shadow-2xl">
                    Start Free Trial <ArrowRight size={20} />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button size="lg" variant="outline" className="h-16 px-12 text-xl rounded-2xl font-bold border-primary/20 text-primary hover:bg-primary/10">
                    Request Demo
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        <QueryForm />
        <Footer />
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────────────────
  //  GENERIC TEMPLATE — all other industries
  // ─────────────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />

      {/* ── 1. Hero ── */}
      <section
        className="relative pt-32 pb-24 overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(135deg, hsl(215 50% 15% / 0.95) 0%, hsl(210 40% 22% / 0.92) 50%, hsl(195 45% 25% / 0.9) 100%), url(${img})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container mx-auto px-4 relative z-10">
          <Link to="/" className="inline-flex items-center gap-2 text-primary-foreground/40 hover:text-secondary transition-all mb-12 text-sm font-bold tracking-widest uppercase">
            <ArrowLeft size={16} className="text-secondary" /> Home / {industry.name}
          </Link>
          <div className="max-w-4xl">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="flex items-center gap-6 mb-8">
                <div className="w-20 h-20 rounded-[2rem] bg-secondary/10 backdrop-blur-md flex items-center justify-center border border-secondary/20 shadow-2xl shadow-secondary/5 rotate-3">
                  <Icon size={40} className="text-secondary -rotate-3" strokeWidth={1.5} />
                </div>
                <div>
                  <h1 className="font-display text-4xl md:text-7xl font-black text-primary-foreground tracking-tighter">{industry.name}</h1>
                  <span className="inline-block mt-2 px-3 py-1 bg-secondary text-primary text-[10px] font-black uppercase tracking-[0.2em] rounded-md">Enterprise Solution</span>
                </div>
              </div>
              <p className="text-primary-foreground/70 text-xl md:text-2xl max-w-2xl mb-10 leading-relaxed italic">
                "{industry.heroDesc}"
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/get-started">
                  <Button size="lg" variant="secondary" className="h-16 px-10 text-lg font-bold rounded-2xl shadow-xl shadow-secondary/10">
                    Schedule Industry Demo <ArrowRight size={20} className="ml-2" />
                  </Button>
                </Link>
                <Link to="/services">
                  <Button size="lg" variant="outline" className="h-16 px-10 text-lg text-black font-bold border-primary-foreground/20 hover:bg-primary-foreground/10">
                    View Technical Specs
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <GetStartedModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* ── 2. Overview ── */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-6">
              <span className="text-secondary font-black tracking-[0.3em] uppercase text-xs">Platform Overview</span>
              <h2 className="font-display text-4xl md:text-5xl font-black text-primary leading-tight">{industry.overviewTitle}</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">{industry.overviewDesc}</p>
              <div className="flex flex-wrap gap-3 pt-4">
                {industry.features.slice(0, 3).map((f) => (
                  <span key={f} className="px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-bold">{f}</span>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="grid grid-cols-2 gap-4">
              {industry.stats.map((stat) => (
                <div key={stat.label} className="p-8 rounded-[2rem] bg-background border border-border/50 hover:border-secondary/30 transition-colors text-center group">
                  <div className="font-display text-4xl md:text-5xl font-black text-secondary mb-2 group-hover:scale-110 transition-transform inline-block">{stat.val}</div>
                  <div className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 3. Pain Points ── */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary rounded-full blur-[120px]" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20 space-y-4">
            <span className="text-secondary font-black tracking-[0.3em] uppercase text-xs">Industry Struggles</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold">Turning Pain Points into <span className="text-secondary italic">Power.</span></h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {industry.painPoints.map((item, i) => (
              <motion.div key={item.problem} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="p-10 rounded-[3rem] bg-primary-foreground/5 border border-primary-foreground/10 hover:bg-primary-foreground/10 transition-all group"
              >
                <AlertTriangle size={32} className="text-secondary mb-6 group-hover:scale-110 transition-transform" />
                <h4 className="text-xl font-bold mb-4">Problem: {item.problem}</h4>
                <div className="h-0.5 w-10 bg-secondary/50 mb-4 group-hover:w-full transition-all duration-500" />
                <p className="text-primary-foreground/50 text-sm leading-relaxed">{item.solution}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. Process Steps ── */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <span className="text-secondary font-black tracking-[0.3em] uppercase text-xs">End-to-End Workflow</span>
            <h2 className="font-display text-4xl md:text-5xl font-black text-primary">
              How ProcessIQ Works for <span className="text-secondary italic">{industry.name}</span>
            </h2>
          </div>
          <div className="relative max-w-5xl mx-auto">
            <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-secondary/20 via-secondary/50 to-secondary/20" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {industry.processSteps.map((step, i) => (
                <motion.div key={step.step} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }} className="relative text-center group">
                  <div className="w-16 h-16 rounded-2xl bg-secondary/10 border-2 border-secondary/30 flex items-center justify-center mx-auto mb-6 group-hover:bg-secondary group-hover:border-secondary transition-all duration-300 relative z-10">
                    <span className="font-black text-secondary text-lg group-hover:text-primary transition-colors">{step.step}</span>
                  </div>
                  <div className="p-6 rounded-[2rem] bg-card border border-border/50 hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/5 transition-all">
                    <h4 className="font-bold text-lg mb-3 text-primary">{step.title}</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
                  </div>
                  {i < industry.processSteps.length - 1 && (
                    <ChevronRight size={20} className="hidden lg:block absolute top-8 -right-4 text-secondary/40 z-20" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. Core Features ── */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <span className="text-secondary font-black tracking-[0.3em] uppercase text-xs mb-4 block">Core Capabilities</span>
              <h2 className="font-display text-4xl md:text-6xl font-black text-primary mb-10 leading-tight">
                Mastering {industry.name} <span className="text-secondary italic">Workflows.</span>
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {industry.features.map((f, i) => (
                  <motion.div key={f} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                    className="flex items-start gap-4 p-5 rounded-[1.5rem] bg-background border border-border/50 hover:border-secondary transition-all hover:shadow-xl hover:shadow-secondary/5"
                  >
                    <CheckCircle2 size={24} className="text-secondary shrink-0 mt-0.5" />
                    <span className="text-sm font-bold text-primary leading-tight">{f}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="relative group">
              <div className="absolute -inset-4 bg-secondary/5 rounded-[4rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <img src={img} alt={industry.name} className="rounded-[3rem] shadow-[-20px_20px_60px_rgba(0,0,0,0.1)] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 6. Stats Bar ── */}
      <section className="py-24 bg-background border-y border-border/50 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {industry.stats.map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center group">
                <div className="font-display text-5xl md:text-7xl font-black text-primary mb-2 group-hover:text-secondary transition-colors">{stat.val}</div>
                <div className="text-xs font-black uppercase tracking-[0.3em] text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 7. Strategic Framework ── */}
      <section className="py-32 bg-background relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12 xl:gap-24 items-center">
            <div className="lg:w-1/2 space-y-12 order-2 lg:order-1">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20">
                  <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                  <span className="text-secondary font-black tracking-[0.2em] uppercase text-[10px]">Operational Excellence</span>
                </div>
                <h2 className="font-display text-4xl md:text-6xl font-black text-primary leading-none tracking-tight">
                  Our Strategic <br/> <span className="text-secondary italic">Framework.</span>
                </h2>
                <p className="text-muted-foreground text-lg max-w-lg leading-relaxed">
                  We don't just deploy software; we engineer a transformation. Our 4-step framework ensures that <strong>{industry.name}</strong> leaders gain absolute control.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                {industry.frameworkSteps.map((step, i) => {
                  const StepIcon = FRAMEWORK_ICONS[i];
                  return (
                    <motion.div key={step.title} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                      className="p-6 rounded-[2rem] bg-card border border-border/50 hover:border-secondary/30 hover:shadow-2xl hover:shadow-secondary/5 transition-all group relative overflow-hidden"
                    >
                      <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity"><StepIcon size={64} /></div>
                      <StepIcon size={24} className="text-secondary mb-4" />
                      <h4 className="font-bold text-lg mb-1">{step.title}</h4>
                      <p className="text-muted-foreground text-xs leading-relaxed">{step.desc}</p>
                    </motion.div>
                  );
                })}
              </div>
              <div className="pt-4">
                <Link to="/about">
                  <Button variant="link" className="text-secondary font-black group p-0 text-lg hover:no-underline">
                    Learn more about our methodology <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
            <div className="lg:w-1/2 order-1 lg:order-2">
              <div className="relative">
                <div className="absolute -inset-10 bg-gradient-to-tr from-primary/20 via-transparent to-secondary/10 rounded-[4rem] blur-3xl opacity-50" />
                <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="relative z-10 rounded-[3.5rem] overflow-hidden border border-white/10 shadow-2xl">
                  <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop" alt="Strategic Implementation" className="w-full h-[600px] object-cover contrast-110 brightness-90" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent opacity-60" />
                  <div className="absolute bottom-8 left-8 right-8 p-8 rounded-[2rem] bg-background/30 backdrop-blur-xl border border-white/20 shadow-2xl">
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center text-primary shadow-lg shadow-secondary/20"><Cpu size={32} /></div>
                      <div>
                        <h5 className="text-primary-foreground font-black text-xl italic leading-none">High-Tech Integration</h5>
                        <p className="text-primary-foreground/60 text-xs mt-2 uppercase tracking-widest font-bold">100% Reliable Cloud Architecture</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
                <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute -top-12 -right-8 z-20 p-6 rounded-3xl bg-secondary text-primary shadow-2xl shadow-secondary/30 hidden xl:block">
                  <div className="flex flex-col items-center">
                    <span className="text-5xl font-black italic tracking-tighter">98.9%</span>
                    <span className="text-[10px] font-black uppercase tracking-widest opacity-70">Uptime Reliability</span>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 8. Benefits ── */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_at_bottom_left,var(--secondary),transparent_50%)]" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16 space-y-4">
            <span className="text-secondary font-black tracking-[0.3em] uppercase text-xs">Strategic Edge</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold">
              Why <span className="text-secondary italic">{industry.name}</span> Leaders Choose Us
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {industry.benefits.map((benefit, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="p-10 rounded-[3rem] bg-primary-foreground/5 border border-primary-foreground/10 hover:bg-primary-foreground/10 transition-all group"
              >
                <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                  <CheckCircle2 size={28} className="text-secondary" />
                </div>
                <h4 className="text-xl font-bold mb-4">{benefit.split(' ').slice(0, 3).join(' ')}</h4>
                <div className="h-px w-8 bg-secondary/30 mb-4 group-hover:w-full transition-all duration-500" />
                <p className="text-primary-foreground/50 text-sm leading-relaxed">{benefit}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 9. Integration Ecosystem ── */}
      <section className="py-32 bg-background relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-20">
            <span className="text-secondary font-black tracking-[0.3em] uppercase text-xs mb-4 block">Universal Connectivity</span>
            <h2 className="font-display text-4xl md:text-6xl font-black text-primary leading-tight">
              A Unified Ecosystem for <br/> <span className="text-secondary italic">Digital Growth.</span>
            </h2>
            <p className="text-muted-foreground text-lg mt-6 max-w-2xl mx-auto">
              Our platform seamlessly integrates with your existing tech stack, ensuring that {industry.name} operations are always synchronized and data-driven.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Native CRM",       desc: "Built-in lead and pipeline management tailored for your workflow.", icon: Users     },
              { title: "Financial APIs",   desc: "Automated bookkeeping and invoice generation with ease.",           icon: Repeat    },
              { title: "Global Compliance",desc: "Real-time updates to labor laws and tax regulations.",             icon: ShieldCheck },
              { title: "Live Analytics",   desc: "Deep-dive insights with custom reporting engines.",                icon: TrendingUp },
            ].map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="p-8 rounded-[2rem] bg-card border border-border/50 hover:border-secondary/30 hover:shadow-2xl hover:shadow-secondary/5 transition-all group text-center"
              >
                <div className="w-16 h-16 rounded-3xl bg-secondary/5 flex items-center justify-center mx-auto mb-6 text-secondary group-hover:bg-secondary group-hover:text-primary transition-all">
                  <item.icon size={32} />
                </div>
                <h4 className="font-bold text-lg mb-2 text-primary">{item.title}</h4>
                <p className="text-muted-foreground text-xs leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-20 text-center">
            <Link to="/contact">
              <Button variant="outline" size="lg" className="rounded-2xl px-12 h-16 text-lg font-bold border-secondary/20 hover:bg-secondary/5 group">
                Request Custom Integration <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <QueryForm />
      <Footer />
    </div>
  );
};

export default IndustryPage;