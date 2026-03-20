import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, CheckCircle2, User, Building2, Briefcase, Users, Mail, Phone, Clock, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";

interface GetStartedModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const GetStartedModal = ({ isOpen, onClose }: GetStartedModalProps) => {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast({
      title: "Request Received",
      description: "Our solutions team will contact you shortly.",
    });
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 3000);
  };

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-primary/40 backdrop-blur-md p-4 md:p-10 overflow-auto">
            {/* Backdrop Click Area */}
            <div className="absolute inset-0" onClick={onClose} />

            {/* Modal Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              className="relative w-full max-w-6xl bg-card border border-border/50 rounded-[3rem] shadow-2xl overflow-hidden z-10 flex flex-col lg:flex-row"
            >
              {/* Left Side: Premium Info Panel */}
              <div className="lg:w-2/5 bg-primary p-12 text-primary-foreground relative overflow-hidden flex flex-col justify-between min-h-[400px]">
                {/* Background Decorations */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-[100px] -mr-32 -mt-32" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-[100px] -ml-32 -mb-32" />

                <div className="relative z-10 space-y-8">
                  <div>
                    <span className="text-secondary font-black tracking-[0.3em] uppercase text-[10px]">ProcessIQ Tech</span>
                    <h2 className="font-display text-4xl font-black mt-4 italic leading-tight">
                      Elevate Your <br /> <span className="text-secondary">Business Logic.</span>
                    </h2>
                  </div>

                  <div className="space-y-6">
                    {[
                      { icon: CheckCircle2, title: "FBR Compliant", desc: "Built-in local tax & compliance logic." },
                      { icon: Users, title: "SME Focused", desc: "Tailored specifically for  logistics & retail." },
                      { icon: Building2, title: "Scalable Core", desc: "Cloud or On-Premise. Your choice, your data." }
                    ].map((benefit, i) => (
                      <div key={i} className="flex gap-4 group">
                        <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary shrink-0 group-hover:bg-secondary group-hover:text-primary transition-colors">
                          <benefit.icon size={20} />
                        </div>
                        <div>
                          <h4 className="font-bold text-sm tracking-tight">{benefit.title}</h4>
                          <p className="text-xs text-primary-foreground/60 leading-relaxed mt-1">{benefit.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative z-10 pt-12">
                   <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                      <p className="text-[10px] uppercase tracking-widest font-black text-secondary mb-2">Trusted By</p>
                      <div className="flex gap-4 opacity-40 grayscale contrast-150">
                        <div className="h-4 w-12 bg-white/20 rounded-full" />
                        <div className="h-4 w-16 bg-white/20 rounded-full" />
                        <div className="h-4 w-10 bg-white/20 rounded-full" />
                      </div>
                   </div>
                </div>
              </div>

              {/* Right Side: Form Content */}
              <div className="lg:w-3/5 p-8 md:p-14 bg-background relative border-t lg:border-t-0 lg:border-l border-border/10">
                {/* Close Button */}
                <button
                  onClick={onClose}
                  className="absolute top-8 right-8 p-2 rounded-full bg-muted/50 hover:bg-muted text-muted-foreground transition-all z-20 hover:rotate-90"
                >
                  <X size={20} />
                </button>

                {!submitted ? (
                  <div className="space-y-10">
                    <div>
                      <h3 className="text-3xl font-black text-primary">Request a <span className="italic text-secondary">Free Demo.</span></h3>
                      <p className="text-muted-foreground mt-2 text-sm italic">Our solution architects will analyze your requirements and get back to you within 24 business hours.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                      <div className="grid md:grid-cols-2 gap-x-8 gap-y-6">
                        <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/80 flex items-center gap-2">
                            <User size={12} className="text-secondary" /> Full Name
                          </label>
                          <Input required placeholder="E.g. John " className="h-12 bg-muted/30 border-none rounded-xl focus-visible:ring-1 focus-visible:ring-secondary" />
                        </div>

                        <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/80 flex items-center gap-2">
                            <Building2 size={12} className="text-secondary" /> Company Name
                          </label>
                          <Input required placeholder="Organization Name" className="h-12 bg-muted/30 border-none rounded-xl focus-visible:ring-1 focus-visible:ring-secondary" />
                        </div>

                        <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/80 flex items-center gap-2">
                            <Briefcase size={12} className="text-secondary" /> Position
                          </label>
                          <select className="w-full h-12 bg-muted/30 border-none rounded-xl px-4 text-sm focus:ring-1 focus:ring-secondary outline-none appearance-none">
                            <option value="">Select Level</option>
                            <option>Director / Owner</option>
                            <option>Department Head</option>
                            <option>IT Administrator</option>
                            <option>Other</option>
                          </select>
                        </div>

                        <div className="space-y-2">
                          <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/80 flex items-center gap-2">
                            <Phone size={12} className="text-secondary" /> Contact number
                          </label>
                          <Input required placeholder="+92 3XX XXXXXXX" className="h-12 bg-muted/30 border-none rounded-xl focus-visible:ring-1 focus-visible:ring-secondary" />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/80 flex items-center gap-2">
                          <Mail size={12} className="text-secondary" /> Business Email
                        </label>
                        <Input required type="email" placeholder="name@company.com" className="h-12 bg-muted/30 border-none rounded-xl focus-visible:ring-1 focus-visible:ring-secondary" />
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/80 flex items-center gap-2">
                          <MessageSquare size={12} className="text-secondary" /> Primary Requirements
                        </label>
                        <Textarea placeholder="Briefly describe your business needs..." className="min-h-[100px] bg-muted/30 border-none rounded-xl focus-visible:ring-1 focus-visible:ring-secondary resize-none" />
                      </div>

                      <div className="flex flex-wrap gap-6 pt-2">
                        {["Custom Deployment", "Budget Estimate", "Partnership"].map((tag) => (
                           <div key={tag} className="flex items-center gap-2">
                              <Checkbox id={tag} className="border-secondary data-[state=checked]:bg-secondary data-[state=checked]:text-primary" />
                              <label htmlFor={tag} className="text-[10px] font-bold uppercase tracking-wider cursor-pointer hover:text-secondary transition-colors">{tag}</label>
                           </div>
                        ))}
                      </div>

                      <Button className="w-full h-16 bg-primary text-primary-foreground hover:bg-primary/90 text-lg font-black rounded-2xl gap-3 shadow-2xl shadow-primary/20 transition-all hover:scale-[1.01] hover:-translate-y-1 active:scale-95">
                        Submit Inquiry <Send size={20} />
                      </Button>
                    </form>
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-8 p-10">
                    <motion.div
                      initial={{ scale: 0, rotate: -10 }}
                      animate={{ scale: 1, rotate: 0 }}
                      className="w-28 h-28 bg-secondary text-primary rounded-[2rem] flex items-center justify-center shadow-2xl shadow-secondary/30"
                    >
                      <CheckCircle2 size={56} />
                    </motion.div>
                    <div className="space-y-4">
                      <h3 className="text-4xl font-black italic text-primary tracking-tight">Success!</h3>
                      <p className="text-muted-foreground text-sm uppercase tracking-widest font-bold">Inquiry Logged</p>
                      <p className="text-muted-foreground text-lg italic leading-relaxed pt-4 border-t border-border mt-10">
                        Our experts are reviewing your technical <br /> requirements right now.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default GetStartedModal;
