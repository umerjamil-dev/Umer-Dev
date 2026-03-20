import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Shield,
  Lock,
  ShieldCheck,
  FileText,
  Server,
  Activity,
  UserCheck,
  Handshake,
  ArrowRight,
  Database,
  EyeOff,
  Briefcase,
  AlertTriangle,
  Mail,
  CheckCircle2,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

import securityHero from "@/assets/security_hero.png";
import securityArchitecture from "@/assets/security_architecture.png";
import cloudInfrastructure from "@/assets/cloud_infrastructure.png";

const DataProtection = () => {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-secondary/30">
      <Navbar />

      {/* 1. Hero Section */}
      <section className="relative pt-32 pb-24 overflow-hidden bg-primary">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <img
            src={securityHero}
            className="w-full h-full object-cover opacity-20 scale-110 animate-pulse-slow"
            alt="Security Background"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/50 via-primary to-primary" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-sm font-bold mb-8"
          >
            <Shield size={16} />
            Enterprise-Grade Security
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-black text-primary-foreground mb-8 tracking-tight leading-[1.1]"
          >
            Security & <br />
            <span className="text-secondary text-glow">Data Protection</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-primary-foreground/70 max-w-4xl mx-auto leading-relaxed mb-12"
          >
            Your Data. Fully Protected. Always Under Your Control.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Link to="/get-started">
              <Button
                size="lg"
                className="bg-secondary text-primary hover:bg-secondary/90 h-16 px-10 text-lg rounded-2xl font-bold shadow-xl shadow-secondary/20"
              >
                Get Started Today <ArrowRight size={20} className="ml-2" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground/20 text-black hover:bg-primary-foreground/10 h-16 px-10 text-lg rounded-2xl font-bold backdrop-blur-sm"
              >
                Request a Demo
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. Introduction */}
      <section className="py-24 bg-card relative z-10 -mt-12 rounded-t-[3rem] border-t border-border/50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              At <span className="text-primary font-bold">ProcessIQ Tech</span>, we recognize that HR and customer data is among your organization’s most sensitive and valuable assets. Our platform is built with a <strong>security-first, privacy-by-design</strong> architecture to ensure that your data remains protected, confidential, and accessible only to authorized users within your organization.
            </p>
            <div className="mt-8 p-6 rounded-3xl bg-secondary/5 border border-secondary/10 inline-block">
               <p className="text-primary font-semibold italic text-lg">
                We combine advanced encryption, strict access controls, and continuous monitoring to deliver a secure and reliable system you can trust.
               </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Security-First Architecture */}
      <section className="py-32 bg-background overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 text-secondary font-black tracking-widest text-xs uppercase bg-secondary/5 px-3 py-1 rounded-lg">
                <ShieldCheck size={16} />
                Architecture
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-black text-primary leading-tight flex items-center gap-3">
                <Shield className="text-secondary" size={40} />
                <span>
                  Security-First <br />
                  <span className="text-secondary">Architecture</span>
                </span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Our systems are designed from the ground up with security at every layer:
              </p>
              <div className="grid gap-6">
                {[
                  { title: "Multi-layered Security", desc: "Advanced protection at application and infrastructure levels." },
                  { title: "Secure Authentication", desc: "Rigorous session management and authentication protocols." },
                  { title: "Threat Protection", desc: "Defending against unauthorized access and common cyber threats." },
                  { title: "Data Isolation", desc: "Strict segregation of customer environments for total isolation." },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-4 p-5 rounded-2xl bg-secondary/5 border border-secondary/10 hover:bg-secondary/10 transition-colors"
                  >
                    <CheckCircle2 className="text-secondary shrink-0 mt-1" size={24} />
                    <div>
                      <h4 className="font-bold text-primary">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground italic border-l-4 border-secondary pl-4">
                We continuously review and enhance our architecture to stay aligned with modern security standards.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
               <div className="absolute -inset-10 bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />
               <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-4 border-secondary/20">
                 <img src={securityArchitecture} alt="Security Architecture" className="w-full h-full object-cover" />
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Advanced Data Encryption */}
      <section className="py-32 bg-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 p-10 opacity-5 rotate-12">
            <Lock size={400} className="text-secondary" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
             <h2 className="font-display text-4xl md:text-5xl font-black text-primary-foreground mb-6">
               Advanced Data Encryption
             </h2>
             <p className="text-primary-foreground/60 text-xl max-w-3xl mx-auto">
               We implement strong encryption mechanisms to protect your data at all times.
             </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Database,
                title: "Data in Transit",
                desc: "All communication between your users and our platform is secured using SSL/TLS encryption, preventing interception.",
              },
              {
                icon: Shield,
                title: "Data at Rest",
                desc: "Sensitive data is stored using industry-standard encryption protocols, ensuring information remains protected even when stored.",
              },
              {
                icon: Lock,
                title: "Encryption by Design",
                desc: "Encryption keys are securely managed with tampering protection and breach-proof confidentiality.",
              },
            ].map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-primary/50 backdrop-blur-md p-10 rounded-[2.5rem] border border-primary-foreground/10 hover:border-secondary transition-all group"
              >
                <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center text-primary mb-8 group-hover:scale-110 transition-transform shadow-lg shadow-secondary/20">
                   <v.icon size={32} />
                </div>
                <h3 className="font-display text-2xl font-bold text-primary-foreground mb-4">{v.title}</h3>
                <p className="text-primary-foreground/50 leading-relaxed text-lg">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. & 6. Access Policies */}
      <section className="py-32 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Zero Vendor Access */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-12 rounded-[3.5rem] bg-card border border-border flex flex-col justify-between group hover:shadow-2xl transition-all"
            >
              <div className="space-y-8">
                <div className="w-20 h-20 rounded-3xl bg-primary flex items-center justify-center text-secondary shadow-xl group-hover:rotate-6 transition-transform">
                  <EyeOff size={40} />
                </div>
                <h3 className="font-display text-3xl font-black text-primary">Zero Vendor Access Policy</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  We follow a strict zero-access principle, meaning your HR records, employee data, and customer information remain private. <strong>Only users authorized by your organization can access system data.</strong>
                </p>
              </div>
              <div className="mt-8 pt-8 border-t border-border/50">
                 <div className="flex items-center gap-2 text-secondary font-bold">
                    <Shield size={18} />
                    Maximum Confidentiality Guaranteed
                 </div>
              </div>
            </motion.div>

            {/* Customer-Controlled Support Access */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-12 rounded-[3.5rem] bg-primary text-primary-foreground flex flex-col justify-between relative overflow-hidden group shadow-2xl"
            >
              <div className="absolute -bottom-10 -right-10 opacity-10 rotate-12 transition-transform group-hover:rotate-0 duration-700">
                  <UserCheck size={250} />
              </div>
              <div className="space-y-8 relative z-10">
                <div className="w-20 h-20 rounded-3xl bg-secondary flex items-center justify-center text-primary shadow-xl">
                  <Handshake size={40} />
                </div>
                <h3 className="font-display text-3xl font-black">Customer-Controlled Support</h3>
                <p className="text-primary-foreground/70 text-lg leading-relaxed">
                  Technical support access is granted <strong>only with your explicit approval</strong>. You maintain full control: approve, revoke, or change troubleshooting access at any time.
                </p>
              </div>
              <div className="mt-8 pt-8 border-t border-primary-foreground/10 relative z-10">
                 <div className="flex items-center gap-2 text-secondary font-bold">
                    <CheckCircle2 size={18} />
                    Transparent and Responsible Action
                 </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 7. RBAC */}
      <section className="py-24 bg-secondary/5 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 space-y-8">
               <h2 className="font-display text-4xl font-black text-primary">Role-Based Access Control (RBAC)</h2>
               <p className="text-muted-foreground text-xl leading-relaxed italic">
                 "Granular control over who sees what, ensuring data exposure risks are minimized."
               </p>
               <div className="space-y-4">
                  {[
                    "Define roles based on job responsibilities",
                    "Restrict sensitive modules (HR, payroll, CRM)",
                    "Ensure role-relevant data access only",
                    "Minimize risk of internal data exposure"
                  ].map((text, i) => (
                    <div key={i} className="flex items-center gap-3 font-bold text-primary">
                      <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-primary text-xs">
                        {i + 1}
                      </div>
                      {text}
                    </div>
                  ))}
               </div>
            </div>
            <div className="lg:w-1/2 bg-primary p-12 rounded-[3rem] shadow-2xl relative overflow-hidden">
                <div className="space-y-6 relative z-10">
                  <div className="inline-block p-4 bg-secondary/20 rounded-2xl">
                    <Briefcase className="text-secondary" size={32} />
                  </div>
                  <h4 className="text-3xl font-bold text-primary-foreground">Secure & Structured Access</h4>
                  <p className="text-primary-foreground/40 leading-relaxed">
                    Designed to provide a secure framework across your entire organization, giving administrators full visibility and control over data permissions.
                  </p>
                </div>
                <div className="absolute top-0 right-0 p-10 opacity-5">
                   <UserCheck size={200} />
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Cloud Infrastructure */}
      <section className="py-32 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative order-2 lg:order-1">
               <div className="absolute -inset-10 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
               <img src={cloudInfrastructure} alt="Cloud Infrastructure" className="relative rounded-[3rem] shadow-2xl border-4 border-primary/10" />
            </div>
            <div className="space-y-8 order-1 lg:order-2 lg:pl-10">
               <h2 className="font-display text-4xl md:text-5xl font-black text-primary leading-tight flex items-center gap-3">
                 <Server className="text-secondary" size={40} />
                 <span>
                   Secure Cloud <br/>
                   <span className="text-secondary">Infrastructure</span>
                 </span>
               </h2>
               <p className="text-muted-foreground text-lg leading-relaxed">
                 Your data is hosted on secure and reliable cloud environments designed for high availability and resilience:
               </p>
               <div className="grid sm:grid-cols-2 gap-6">
                 {[
                   { icon: Activity, title: "High Availability", text: "Redundant systems to prevent downtime." },
                   { icon: Database, title: "Automated Backups", text: "Regular and reliable data preservation." },
                   { icon: ShieldCheck, title: "Disaster Recovery", text: "Mechanisms to ensure business continuity." },
                   { icon: Server, title: "Resilient Systems", text: "Protection against hardware failure." },
                 ].map((v, i) => (
                   <div key={i} className="p-6 rounded-3xl bg-card border border-border group hover:border-secondary transition-colors">
                      <v.icon className="text-secondary mb-4 group-hover:scale-110 transition-transform" size={28} />
                      <h4 className="font-bold text-primary mb-2 tracking-tight">{v.title}</h4>
                      <p className="text-xs text-muted-foreground">{v.text}</p>
                   </div>
                 ))}
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9., 10., 11. Monitoring, Privacy, Compliance */}
      <section className="py-32 bg-primary">
         <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8">
               {/* Monitoring */}
               <motion.div 
                 whileHover={{ y: -10 }}
                 className="p-10 rounded-[2.5rem] bg-background border border-primary-foreground/10 text-center"
                >
                  <Activity className="text-secondary mx-auto mb-6" size={48} />
                  <h3 className="font-display text-2xl font-black text-primary mb-4">Threat Protection</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Active real-time monitoring, proactive threat detection, and timely vulnerability assessments keep your operations immune to potential risks.
                  </p>
               </motion.div>

               {/* Privacy */}
               <motion.div 
                 whileHover={{ y: -10 }}
                 className="p-10 rounded-[2.5rem] bg-secondary text-primary text-center shadow-2xl"
                >
                  <UserCheck className="text-primary mx-auto mb-6" size={48} />
                  <h3 className="font-display text-2xl font-black mb-4">100% Data Ownership</h3>
                  <p className="text-primary/70 text-sm leading-relaxed font-medium">
                    You retain 100% ownership. We do not sell or rent data. It is used strictly to provide and improve services while you remain in full control.
                  </p>
               </motion.div>

               {/* Compliance */}
               <motion.div 
                 whileHover={{ y: -10 }}
                 className="p-10 rounded-[2.5rem] bg-background border border-primary-foreground/10 text-center"
                >
                  <FileText className="text-secondary mx-auto mb-6" size={48} />
                  <h3 className="font-display text-2xl font-black text-primary mb-4">Compliance</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Developed in alignment with globally recognized privacy-first practices and modern standards ensuring reliability for all businesses.
                  </p>
               </motion.div>
            </div>
         </div>
      </section>

      {/* 12. & 13. Shared Responsibility & Trust */}
      <section className="py-32 bg-background relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto rounded-[4rem] bg-card border border-border p-12 md:p-20 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-10 opacity-[0.03] rotate-12">
               <ShieldCheck size={400} />
             </div>
             
             <div className="grid lg:grid-cols-2 gap-16 relative z-10">
               <div className="space-y-10">
                  <div className="space-y-4">
                    <h2 className="font-display text-3xl font-black text-primary flex items-center gap-3">
                      <AlertTriangle className="text-secondary" />
                      Shared Responsibility
                    </h2>
                    <p className="text-muted-foreground">
                      Security is a shared commitment. We recommend following best practices to maintain maximum protection.
                    </p>
                  </div>
                  <ul className="space-y-4">
                    {[
                      "Using strong and unique passwords",
                      "Limiting access to trusted personnel only",
                      "Regularly reviewing user roles & permissions",
                      "Avoiding credential sharing"
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-primary font-bold">
                        <ArrowRight size={16} className="text-secondary" /> {item}
                      </li>
                    ))}
                  </ul>
               </div>

               <div className="space-y-10">
                  <div className="space-y-4">
                    <h2 className="font-display text-3xl font-black text-primary flex items-center gap-3">
                      <Handshake className="text-secondary" />
                      Trust & Transparency
                    </h2>
                    <p className="text-muted-foreground">
                      Security is a commitment. Our platform ensures confidentiality, controlled access, and uninterrupted operations.
                    </p>
                  </div>
                  <div className="p-8 rounded-3xl bg-primary text-secondary font-black text-xl italic shadow-xl">
                    "We provide the technology — you remain in full control of your data."
                  </div>
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* 14. Final CTA */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className=" max-w-7xl mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className=" p-12 md:p-20 rounded-[3rem] bg-secondary text-primary shadow-2xl border-4 border-primary/20 group"
          >
            <h2 className="font-display text-4xl md:text-6xl font-black mb-8 leading-tight">
              Secure Your Business With <span className="italic">Confidence.</span>
            </h2>
            <p className="text-primary/70 text-xl font-bold mb-12 max-w-2xl mx-auto leading-relaxed">
              Whether you are managing employees, payroll, or customer relationships, our platform ensures your data is protected with the highest level of security.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link to="/get-started">
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 h-16 px-10 text-lg rounded-2xl font-bold shadow-xl shadow-primary/20"
                >
                  Get Started Today
                </Button>
              </Link>
              <Link to="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary/10 h-16 px-10 text-lg rounded-2xl font-bold"
                >
                  Request a Demo
                </Button>
              </Link>
            </div>
          </motion.div>

          <div className="mt-20 space-y-8 text-center">
             <h3 className="text-primary-foreground font-bold text-3xl">Have Questions About Security?</h3>
             <p className="text-primary-foreground/40 max-w-xl mx-auto">
               Our team is always available to address your concerns and provide more details about our security practices.
             </p>
             <div className="flex justify-center">
               <a 
                 href="mailto:info@processiqtech.com"
                 className="flex items-center gap-3 px-8 py-4 rounded-xl bg-secondary text-primary font-black hover:bg-secondary/90 transition-all shadow-lg text-lg group"
               >
                 <Mail size={22} className="group-hover:scale-110 transition-transform" />
                 info@processiqtech.com
               </a>
             </div>
          </div>
        </div>
      </section>


      <Footer />
    </div>
  );
};

export default DataProtection;
