import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import {
  X, Send, CheckCircle2, User, Building2, Briefcase,
  Users, Mail, Phone, MessageSquare, ArrowLeft, ShieldCheck, Zap, Globe, Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import axios from "axios";
import { toast } from "react-hot-toast";

const GetStartedPage = () => {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    full_name: "",
    company: "",
    position: "",
    phone: "",
    email: "",
    requirements: "",
    options: [] as string[],
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (tag: string, checked: boolean) => {
    setFormData((prev) => {
      const options = checked 
        ? [...prev.options, tag] 
        : prev.options.filter((o) => o !== tag);
      return { ...prev, options };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post("https://processiqtech.com/php/send_email_dynamic.php", formData, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.data && response.status === 200) {
        setSubmitted(true);
        toast.success("Request Received! Our solutions team will contact you shortly.");
        setFormData({
          full_name: "",
          company: "",
          position: "",
          phone: "",
          email: "",
          requirements: "",
          options: [],
        });
        setTimeout(() => {
          navigate("/");
        }, 4500);
      } else {
        toast.error("Failed to send inquiry. Please try again.");
      }
    } catch (error) {
      console.error("Error sending inquiry:", error);
      toast.error("An error occurred. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col lg:flex-row">

      {/* ── Left Panel ─────────────────────────────────────────── */}
      <div className="lg:w-2/5 bg-primary text-primary-foreground relative overflow-hidden flex flex-col justify-between p-10 lg:p-16 min-h-[40vh] lg:min-h-screen">
        {/* Decorative blurs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/15 rounded-full blur-[120px] -mr-48 -mt-48 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] -ml-48 -mb-48 pointer-events-none" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMwLTkuOTQtOC4wNi0xOC0xOC0xOFYwaDQydjQySDM2VjE4eiIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjAyKSIvPjwvZz48L3N2Zz4=')] opacity-30 pointer-events-none" />

        {/* Top: Logo + Back link */}
        <div className="relative z-10">
          <Link to="/" className="inline-flex items-center gap-2 text-primary-foreground/60 hover:text-secondary transition-colors text-sm font-medium mb-10 group">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <span className="text-secondary font-black tracking-[0.3em] uppercase text-[10px]">
              ProcessIQ<span className="text-primary-foreground/50">Tech</span>
            </span>
            <h1 className="font-display text-4xl lg:text-5xl font-black mt-4 leading-tight">
              Elevate Your <br />
              <span className="italic text-secondary">Business Logic.</span>
            </h1>
            <p className="text-primary-foreground/60 mt-4 text-sm leading-relaxed max-w-xs">
              HRMS & CRM solution. Purpose-built for local compliance and scalable growth.
            </p>
          </motion.div>

          {/* Benefits */}
          <motion.div
            className="mt-12 space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {[
              { icon: ShieldCheck, title: "FBR Compliant", desc: "Built-in local tax & compliance logic." },
              { icon: Users,       title: "SME Focused",   desc: "Tailored for  logistics & retail." },
              { icon: Zap,         title: "Scalable Core", desc: "Cloud or On-Premise. Your choice, your data." },
              { icon: Globe,       title: "English", desc: "Full bilingual interface support." },
            ].map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.08 }}
                className="flex gap-4 group"
              >
                <div className="w-10 h-10 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary shrink-0 group-hover:bg-secondary group-hover:text-primary transition-colors duration-300">
                  <b.icon size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-sm tracking-tight">{b.title}</h4>
                  <p className="text-xs text-primary-foreground/55 leading-relaxed mt-0.5">{b.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Bottom: Trusted By */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="relative z-10 mt-12"
        >
        </motion.div>
      </div>

      {/* ── Right Panel: Form ───────────────────────────────────── */}
      <div className="lg:w-3/5 flex flex-col justify-center bg-background px-6 py-12 lg:px-16 lg:py-20 relative">
        {/* Close / back */}
        <Link
          to="/"
          className="absolute top-6 right-6 p-2 rounded-full bg-muted/60 hover:bg-muted text-muted-foreground hover:rotate-90 transition-all duration-300"
        >
          <X size={20} />
        </Link>

        {!submitted ? (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl w-full mx-auto space-y-10"
          >
            {/* Heading */}
            <div>
              <h2 className="text-3xl lg:text-4xl font-black text-primary">
                Request a <span className="italic text-secondary">Free Demo.</span>
              </h2>
              <p className="text-muted-foreground mt-2 text-sm italic">
                Our solution architects will analyze your requirements and respond within 24 business hours.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-7">
              {/* Grid row */}
              <div className="grid md:grid-cols-2 gap-x-6 gap-y-6">
                {/* Full Name */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/80 flex items-center gap-2">
                    <User size={11} className="text-secondary" /> Full Name
                  </label>
                  <Input 
                    name="full_name"
                    value={formData.full_name}
                    onChange={handleChange}
                    required 
                    placeholder="E.g. John" 
                    className="h-12 bg-muted/30 border border-border/40 rounded-xl focus-visible:ring-1 focus-visible:ring-secondary" 
                  />
                </div>

                {/* Company */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/80 flex items-center gap-2">
                    <Building2 size={11} className="text-secondary" /> Company Name
                  </label>
                  <Input 
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    required 
                    placeholder="Organization Name" 
                    className="h-12 bg-muted/30 border border-border/40 rounded-xl focus-visible:ring-1 focus-visible:ring-secondary" 
                  />
                </div>

                {/* Position */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/80 flex items-center gap-2">
                    <Briefcase size={11} className="text-secondary" /> Position
                  </label>
                  <div className="relative">
                    <select 
                      name="position"
                      value={formData.position}
                      onChange={handleChange}
                      required
                      className="w-full h-12 bg-muted/30 border border-border/40 rounded-xl px-4 text-sm focus:ring-1 focus:ring-secondary outline-none appearance-none text-foreground"
                    >
                      <option value="">Select Level</option>
                      <option>Director / Owner</option>
                      <option>Department Head</option>
                      <option>IT Administrator</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/80 flex items-center gap-2">
                    <Phone size={11} className="text-secondary" /> Contact Number
                  </label>
                  <Input 
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required 
                    placeholder="+92 3XX XXXXXXX" 
                    className="h-12 bg-muted/30 border border-border/40 rounded-xl focus-visible:ring-1 focus-visible:ring-secondary" 
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/80 flex items-center gap-2">
                  <Mail size={11} className="text-secondary" /> Business Email
                </label>
                <Input 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required 
                  type="email" 
                  placeholder="name@company.com" 
                  className="h-12 bg-muted/30 border border-border/40 rounded-xl focus-visible:ring-1 focus-visible:ring-secondary" 
                />
              </div>

              {/* Requirements */}
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/80 flex items-center gap-2">
                  <MessageSquare size={11} className="text-secondary" /> Primary Requirements
                </label>
                <Textarea
                  name="requirements"
                  value={formData.requirements}
                  onChange={handleChange}
                  required
                  placeholder="Briefly describe your business needs..."
                  className="min-h-[110px] bg-muted/30 border border-border/40 rounded-xl focus-visible:ring-1 focus-visible:ring-secondary resize-none"
                />
              </div>

              {/* Checkboxes */}
              <div className="flex flex-wrap gap-6 pt-1">
                {["Custom Deployment", "Budget Estimate", "Partnership"].map((tag) => (
                  <div key={tag} className="flex items-center gap-2">
                    <Checkbox
                      id={tag}
                      checked={formData.options.includes(tag)}
                      onCheckedChange={(checked) => handleCheckboxChange(tag, checked as boolean)}
                      className="border-secondary data-[state=checked]:bg-secondary data-[state=checked]:text-primary"
                    />
                    <label
                      htmlFor={tag}
                      className="text-[10px] font-bold uppercase tracking-wider cursor-pointer hover:text-secondary transition-colors"
                    >
                      {tag}
                    </label>
                  </div>
                ))}
              </div>

              {/* Submit */}
              <Button
                type="submit"
                disabled={loading}
                className="w-full h-14 bg-primary text-primary-foreground hover:bg-primary/90 text-base font-black rounded-2xl gap-3 shadow-2xl shadow-primary/20 transition-all hover:scale-[1.01] hover:-translate-y-0.5 active:scale-95"
              >
                {loading ? (
                  <>Processing... <Loader2 className="animate-spin" size={18} /></>
                ) : (
                  <>Submit Inquiry <Send size={18} /></>
                )}
              </Button>
            </form>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-xl w-full mx-auto flex flex-col items-center justify-center text-center space-y-8 py-20"
          >
            <motion.div
              initial={{ scale: 0, rotate: -15 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="w-28 h-28 bg-secondary text-primary rounded-[2rem] flex items-center justify-center shadow-2xl shadow-secondary/30"
            >
              <CheckCircle2 size={56} />
            </motion.div>
            <div className="space-y-3">
              <h3 className="text-4xl font-black italic text-primary tracking-tight">Request Sent!</h3>
              <p className="text-muted-foreground text-sm uppercase tracking-widest font-bold">Inquiry Logged</p>
              <p className="text-muted-foreground text-base italic leading-relaxed pt-6 border-t border-border mt-6 max-w-sm mx-auto">
                Our team is reviewing your requirements. You'll be redirected to the homepage shortly.
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default GetStartedPage;
