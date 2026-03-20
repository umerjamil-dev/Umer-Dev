import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  BarChart3, 
  Users, 
  Calendar, 
  Fingerprint, 
  MessageSquare, 
  PieChart, 
  Settings2, 
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Zap,
  Code,
  Database,
  Layout
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { crm1 , hrm1 , Autotrade1} from "@/assets";
import crm2 from "../assets/crm2.png"
import hrm2 from "../assets/hrm2.png"
import GetStartedModal from "@/components/GetStartedModal";

const Services = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />

      {/* 1. ServicesHero */}
      <section className="relative pt-32 pb-24 overflow-hidden bg-primary">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,hsl(var(--secondary))_0%,transparent_50%)]" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 text-secondary text-sm font-semibold mb-6 tracking-widest uppercase">
              Premier Solutions
            </span>
            <h1 className="font-display text-5xl md:text-7xl font-bold text-primary-foreground mb-8 leading-tight">
              Elevate Your Business with <br/> <span className="text-secondary">Intelligent Automation</span>
            </h1>
            <p className="text-xl text-primary-foreground/70 mb-10 leading-relaxed">
              Tailored HRMS and CRM ecosystems designed to harmonize your workflows and ignite sustainable growth for  SMEs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/get-started">
                <Button 
                  size="lg" 
                  variant="secondary" 
                  className="h-14 px-8 text-lg font-bold"
                >
                  Explore HRMS Suite
                </Button>
              </Link>
              <Link to="/get-started">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="h-14 px-8 text-lg border-primary-foreground/20 text-black hover:bg-primary-foreground/10"
                >
                  Explore CRM Suite
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <GetStartedModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* 2. HRMS_Suite */}
      <section id="hrms" className="py-24 bg-card relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <h2 className="font-display text-4xl font-bold italic border-l-4 border-secondary pl-6">The HRMS Suite</h2>
                <p className="text-muted-foreground text-lg">
                  A comprehensive Human Resource Management System that handles everything from recruitment to retirement, specifically adapted for  labor laws.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  { icon: Clock, title: "Payroll Management", desc: "Automated tax calculations, EOBI, and direct bank transfers." },
                  { icon: Calendar, title: "Leave & Attendance", desc: "Digital shifts, holiday calendars, and compensatory off tracking." },
                  { icon: ShieldCheck, title: "Compliance", desc: "Stay updated with SECP and FBR regulatory reporting standards." },
                  { icon: Users, title: "Self-Service Portal", desc: "Empower employees to view payslips and request leaves independently." }
                ].map((item, i) => (
                  <div key={item.title} className="p-5 rounded-2xl bg-background border border-border/50 hover:border-secondary/30 transition-colors">
                    <item.icon className="text-secondary mb-3" size={24} />
                    <h4 className="font-bold mb-1">{item.title}</h4>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className=""
            >
              <img 
                src={hrm2} 
                alt="HRMS Dashboard Preview" 
                className=""
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. CRM_Suite */}
      <section id="crm" className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center flex-row-reverse">
             <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:order-2 space-y-8"
            >
              <div className="space-y-4">
                <h2 className="font-display text-4xl font-bold italic border-r-4 border-secondary pr-6 text-right">The CRM Powerhouse</h2>
                <p className="text-muted-foreground text-lg text-right">
                  Transform your sales process into a repeatable machine. Capture, nurture, and close leads with unmatched precision.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  { icon: Zap, title: "Lead Management", desc: "Never lose a lead again. Centralized tracking from all channels." },
                  { icon: MessageSquare, title: "WhatsApp Integration", desc: "Sync conversations directly with customer profiles for 100% visibility." },
                  { icon: BarChart3, title: "Sales Pipeline", desc: "Visual drag-and-drop boards to track deals from cold to closed." },
                  { icon: CheckCircle2, title: "Task Automation", desc: "Automate follow-ups and reminders to stay ahead of the competition." }
                ].map((item, i) => (
                  <div key={item.title} className="p-5 rounded-2xl bg-card border border-border/50 hover:border-secondary/30 transition-colors">
                    <item.icon className="text-secondary mb-3" size={24} />
                    <h4 className="font-bold mb-1">{item.title}</h4>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:order-1"
            >
              <div className="relative">
                <div className=" ">
                  <img 
                    src={crm2}
                    alt="CRM Interface" 
                    className="rounded-[3rem] "
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. BespokeEnterpriseDevelopment (Replaces Hardware Integration) */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
         <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-20">
            <h2 className="font-display text-4xl font-bold mb-6">Bespoke Enterprise Development</h2>
            <p className="text-primary-foreground/60 text-lg">
              Beyond off-the-shelf. We build high-performance, custom software solutions that mirror your unique business logic and scale with your ambition.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { icon: Code, title: "Laravel & PHP", desc: "Crafting robust, secure, and lightning-fast backend architectures using modern PHP standards." },
              { icon: Database, title: "MySQL & PostgreSQL", desc: "Optimized database structures designed for complex data integrity and high-concurrency access." },
              { icon: Layout, title: "Custom Web Apps", desc: "Tailor-made dashboards and enterprise portals built from the ground up to fit your workflow." }
            ].map((item, i) => (
              <motion.div 
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-10 rounded-[3rem] bg-primary-foreground/5 border border-primary-foreground/10 hover:bg-primary-foreground/10 transition-all group"
              >
                <div className="w-20 h-20 rounded-full bg-secondary/20 flex items-center justify-center mx-auto mb-8 border border-secondary/30 group-hover:scale-110 transition-transform">
                  <item.icon size={36} className="text-secondary" />
                </div>
                <h4 className="text-2xl font-bold mb-4">{item.title}</h4>
                <p className="text-primary-foreground/40 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ReportingAnalytics */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
             <div className="lg:w-1/2">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="relative group"
                >
                  {/* <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-700 z-10" /> */}
                  <img 
                    src={Autotrade1} 
                    alt="Analytics Dashboard" 
                    className="w-full h-full object-cover "
                  />
                 
                </motion.div>
             </div>
             <div className="lg:w-1/2 space-y-8">
                <h2 className="font-display text-4xl font-bold">Data-Driven Decision Making</h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Stop guessing and start knowing. Our analytics engine crunches raw data into actionable insights for the C-level executive.
                </p>
                <ul className="space-y-6">
                  {[
                    "Customized monthly performance summaries",
                    "Predictive attrition and hiring analytics",
                    "Sales velocity and conversion ratios",
                    "Exportable Excel and PDF reports ready for board meetings"
                  ].map((item) => (
                    <li key={item} className="flex gap-4 items-start">
                      <CheckCircle2 size={24} className="text-secondary mt-1" />
                      <span className="text-foreground font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
             </div>
          </div>
        </div>
      </section>

      {/* 6. CustomAdaptations */}
      <section className="py-24 bg-card border-y border-border/50">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
             <h2 className="font-display text-4xl md:text-5xl font-bold mb-8">Software that Adapts to <span className="text-secondary italic">You</span></h2>
             <p className="text-muted-foreground text-lg mb-12">
               We understand that no two businesses are the same. Our team of experts specializes in customizing the ProcessIQ core to fit your unique industry workflows perfectly.
             </p>
             <div className="flex flex-wrap justify-center gap-6">
               {["Custom Fields", "Unique Workflows", "API Integrations", "Urdu/Local Support"].map((tag) => (
                 <span key={tag} className="px-6 py-3 rounded-full bg-secondary/5 border border-secondary/20 text-secondary font-bold text-sm">
                   {tag}
                 </span>
               ))}
             </div>
          </motion.div>
        </div>
      </section>

      {/* 7. OnboardingRoadmap - Redesigned */}
      <section className="py-32 bg-card relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center text-center mb-24">
            <span className="text-secondary font-bold tracking-[0.2em] uppercase text-xs mb-4">Our Method</span>
            <h2 className="font-display text-4xl md:text-6xl font-bold">The Implementation <span className="text-secondary italic">Pathway</span></h2>
            <div className="w-24 h-1 bg-secondary/30 mt-8 rounded-full" />
          </div>
          
          <div className="relative max-w-6xl mx-auto">
            {/* Animated Vertical Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-secondary/50 via-secondary/20 to-transparent md:-translate-x-1/2" />
            
            <div className="space-y-24">
              {[
                { title: "Discovery & Audit", desc: "Detailed deep-dive into your existing HR & Sales infrastructure to identify gaps and opportunities." },
                { title: "Bespoke Configuration", desc: "Customizing modules, tax brackets, and workflow automations tailored to your specific local niche." },
                { title: "Knowledge Transfer", desc: "Interactive training sessions for your leadership and staff to ensure 100% platform adoption." },
                { title: "Continuous Evolution", desc: "Ongoing 24/7 technical support, monthly performance audits, and regular feature updates." }
              ].map((step, i) => (
                <motion.div 
                  key={step.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className={`relative flex items-center md:justify-between ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  {/* Circle Marker */}
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-secondary rounded-full -translate-x-1.5 md:-translate-x-1.5 z-20 shadow-[0_0_15px_hsl(var(--secondary))] opacity-80" />
                  
                  {/* Number Overlay */}
                  <div className={`hidden md:block absolute top-0 ${i % 2 === 0 ? 'right-[55%]' : 'left-[55%]'} opacity-[0.03] select-none pointer-events-none`}>
                    <span className="text-[12rem] font-display font-black leading-none">{i + 1}</span>
                  </div>

                  {/* Content Card */}
                  <div className="ml-12 md:ml-0 md:w-[45%] group">
                    <div className="relative p-10 rounded-[2.5rem] bg-background border border-border/50 hover:border-secondary/30 hover:shadow-2xl hover:shadow-secondary/5 transition-all duration-500">
                      <div className="flex items-center gap-4 mb-6">
                        <span className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary font-black text-lg">
                          0{i + 1}
                        </span>
                        <h4 className="text-2xl font-bold group-hover:text-secondary transition-colors line-clamp-1">{step.title}</h4>
                      </div>
                      <p className="text-muted-foreground leading-relaxed text-lg italic">
                        "{step.desc}"
                      </p>
                      <div className="mt-8 flex gap-2">
                        <div className="h-1 w-8 bg-secondary/20 rounded-full" />
                        <div className="h-1 w-2 bg-secondary/20 rounded-full" />
                      </div>
                    </div>
                  </div>
                  
                  {/* Spacer for Desktop */}
                  <div className="hidden md:block md:w-[45%]" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. ConsultationCTA */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="p-12 md:p-20 rounded-[4rem] bg-secondary text-secondary-foreground text-center relative overflow-hidden shadow-2xl"
          >
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-[100px]" />
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-accent/20 rounded-full blur-[100px]" />
            
            <h2 className="font-display text-4xl md:text-6xl font-black mb-8 relative z-10">Stop Managing, Start Leading</h2>
            <p className="text-xl opacity-80 mb-12 max-w-2xl mx-auto relative z-10">
              Schedule a 1-on-1 consultation with our solution architects to see how ProcessIQ can transform your daily business operations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
               <Link to="/get-started">
                 <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 h-16 px-12 text-xl rounded-2xl gap-2">
                   Book a Specific Demo <ArrowRight size={20} />
                 </Button>
               </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
