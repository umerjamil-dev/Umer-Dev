import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Send,
  User,
  Mail,
  Phone,
  Briefcase,
  FileText,
  Linkedin,
  Link2,
  ChevronDown,
  CheckCircle2,
  Upload,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface ApplyModalProps {
  isOpen: boolean;
  onClose: () => void;
  jobTitle: string;
}

const EXPERIENCE_OPTIONS = [
  "Less than 1 year",
  "1 – 2 years",
  "3 – 5 years",
  "5 – 8 years",
  "8+ years",
];

const ApplyModal = ({ isOpen, onClose, jobTitle }: ApplyModalProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    experience: "",
    currentSalary: "",
    expectedSalary: "",
    linkedin: "",
    portfolio: "",
    coverLetter: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setFileName(file.name);
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.fullName.trim()) newErrors.fullName = "Full name is required.";
    if (!form.email.trim()) newErrors.email = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Enter a valid email.";
    if (!form.phone.trim()) newErrors.phone = "Phone number is required.";
    if (!form.experience) newErrors.experience = "Please select your experience level.";
    if (!fileName) newErrors.cv = "Please upload your CV.";
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setSubmitted(true);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setSubmitted(false);
      setFileName(null);
      setForm({ fullName: "", email: "", phone: "", experience: "", currentSalary: "", expectedSalary: "", linkedin: "", portfolio: "", coverLetter: "" });
      setErrors({});
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="bg-card border border-border/60 rounded-[2.5rem] shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto pointer-events-auto">

              {/* Header */}
              <div className="bg-primary p-8 rounded-t-[2.5rem] relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-[radial-gradient(circle,hsl(var(--secondary))_0%,transparent_70%)] translate-x-1/2 -translate-y-1/2" />
                </div>
                <div className="relative z-10 flex items-start justify-between gap-4">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-secondary/20 text-secondary text-xs font-bold tracking-wider uppercase mb-3">
                      Apply Now
                    </span>
                    <h2 className="text-primary-foreground font-display text-2xl font-bold leading-tight">
                      {jobTitle}
                    </h2>
                    <p className="text-primary-foreground/50 text-sm mt-1">
                      Fill in the details below and we'll get back to you shortly.
                    </p>
                  </div>
                  <button
                    onClick={handleClose}
                    className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center text-primary-foreground/60 hover:bg-primary-foreground/20 hover:text-primary-foreground transition-colors shrink-0"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* Body */}
              <div className="p-8">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center space-y-4"
                  >
                    <div className="w-20 h-20 rounded-full bg-secondary/10 border border-secondary/20 flex items-center justify-center mx-auto">
                      <CheckCircle2 size={40} className="text-secondary" />
                    </div>
                    <h3 className="text-2xl font-bold font-display">Application Submitted!</h3>
                    <p className="text-muted-foreground max-w-sm mx-auto">
                      Thank you for applying for <span className="text-secondary font-semibold">{jobTitle}</span>. Our team will review your application and reach out within 3–5 business days.
                    </p>
                    <Button
                      onClick={handleClose}
                      variant="secondary"
                      className="mt-4 rounded-2xl h-11 px-8 font-bold"
                    >
                      Close
                    </Button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Row: Full Name + Email */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-sm font-semibold flex items-center gap-2">
                          <User size={14} className="text-secondary" /> Full Name <span className="text-secondary">*</span>
                        </label>
                        <Input
                          name="fullName"
                          placeholder="John Doe"
                          value={form.fullName}
                          onChange={handleChange}
                          className={`rounded-xl h-11 ${errors.fullName ? "border-red-400" : ""}`}
                        />
                        {errors.fullName && <p className="text-red-400 text-xs">{errors.fullName}</p>}
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-sm font-semibold flex items-center gap-2">
                          <Mail size={14} className="text-secondary" /> Email Address <span className="text-secondary">*</span>
                        </label>
                        <Input
                          name="email"
                          type="email"
                          placeholder="you@example.com"
                          value={form.email}
                          onChange={handleChange}
                          className={`rounded-xl h-11 ${errors.email ? "border-red-400" : ""}`}
                        />
                        {errors.email && <p className="text-red-400 text-xs">{errors.email}</p>}
                      </div>
                    </div>

                    {/* Row: Phone + Experience */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-sm font-semibold flex items-center gap-2">
                          <Phone size={14} className="text-secondary" /> Phone Number <span className="text-secondary">*</span>
                        </label>
                        <Input
                          name="phone"
                          type="tel"
                          placeholder="+1 234 567 8900"
                          value={form.phone}
                          onChange={handleChange}
                          className={`rounded-xl h-11 ${errors.phone ? "border-red-400" : ""}`}
                        />
                        {errors.phone && <p className="text-red-400 text-xs">{errors.phone}</p>}
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-sm font-semibold flex items-center gap-2">
                          <Briefcase size={14} className="text-secondary" /> Years of Experience <span className="text-secondary">*</span>
                        </label>
                        <div className="relative">
                          <select
                            name="experience"
                            value={form.experience}
                            onChange={handleChange}
                            className={`w-full h-11 rounded-xl border bg-background px-3 text-sm appearance-none pr-10 focus:outline-none focus:ring-2 focus:ring-secondary/40 ${errors.experience ? "border-red-400" : "border-input"}`}
                          >
                            <option value="">Select experience</option>
                            {EXPERIENCE_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>{opt}</option>
                            ))}
                          </select>
                          <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                        </div>
                        {errors.experience && <p className="text-red-400 text-xs">{errors.experience}</p>}
                      </div>
                    </div>

                    {/* CV Upload */}
                    <div className="space-y-1.5">
                      <label className="text-sm font-semibold flex items-center gap-2">
                        <FileText size={14} className="text-secondary" /> Upload CV / Resume <span className="text-secondary">*</span>
                      </label>
                      <div
                        onClick={() => fileInputRef.current?.click()}
                        className={`w-full h-24 rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors hover:border-secondary/50 hover:bg-secondary/5 ${errors.cv ? "border-red-400" : "border-border"} ${fileName ? "bg-secondary/5 border-secondary/40" : ""}`}
                      >
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept=".pdf,.doc,.docx"
                          className="hidden"
                          onChange={handleFileChange}
                        />
                        <Upload size={20} className={fileName ? "text-secondary" : "text-muted-foreground"} />
                        <span className="text-sm text-muted-foreground">
                          {fileName
                            ? <span className="text-secondary font-semibold">{fileName}</span>
                            : <><span className="text-secondary font-semibold">Click to upload</span> · PDF, DOC, DOCX</>
                          }
                        </span>
                      </div>
                      {errors.cv && <p className="text-red-400 text-xs">{errors.cv}</p>}
                    </div>

                    {/* Row: Current Salary + Expected Salary */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-sm font-semibold flex items-center gap-2">
                          <Briefcase size={14} className="text-secondary" /> Current Salary
                          <span className="text-muted-foreground font-normal text-xs">(optional)</span>
                        </label>
                        <Input
                          name="currentSalary"
                          placeholder="e.g. $2,000 / month"
                          value={form.currentSalary}
                          onChange={handleChange}
                          className="rounded-xl h-11"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-sm font-semibold flex items-center gap-2">
                          <Briefcase size={14} className="text-secondary" /> Expected Salary
                          <span className="text-muted-foreground font-normal text-xs">(optional)</span>
                        </label>
                        <Input
                          name="expectedSalary"
                          placeholder="e.g. $3,000 / month"
                          value={form.expectedSalary}
                          onChange={handleChange}
                          className="rounded-xl h-11"
                        />
                      </div>
                    </div>

                    {/* Row: LinkedIn + Portfolio */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-sm font-semibold flex items-center gap-2">
                          <Linkedin size={14} className="text-secondary" /> LinkedIn Profile
                          <span className="text-muted-foreground font-normal text-xs">(optional)</span>
                        </label>
                        <Input
                          name="linkedin"
                          placeholder="linkedin.com/in/yourname"
                          value={form.linkedin}
                          onChange={handleChange}
                          className="rounded-xl h-11"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-sm font-semibold flex items-center gap-2">
                          <Link2 size={14} className="text-secondary" /> Portfolio / Website
                          <span className="text-muted-foreground font-normal text-xs">(optional)</span>
                        </label>
                        <Input
                          name="portfolio"
                          placeholder="yourportfolio.com"
                          value={form.portfolio}
                          onChange={handleChange}
                          className="rounded-xl h-11"
                        />
                      </div>
                    </div>

                    {/* Cover Letter */}
                    <div className="space-y-1.5">
                      <label className="text-sm font-semibold flex items-center gap-2">
                        <FileText size={14} className="text-secondary" /> Cover Letter
                        <span className="text-muted-foreground font-normal text-xs">(optional)</span>
                      </label>
                      <Textarea
                        name="coverLetter"
                        placeholder="Tell us why you're a great fit for this role..."
                        value={form.coverLetter}
                        onChange={handleChange}
                        rows={4}
                        className="rounded-xl resize-none"
                      />
                    </div>

                    {/* Submit */}
                    <div className="pt-2 flex flex-col sm:flex-row gap-3">
                      <Button
                        type="submit"
                        variant="secondary"
                        size="lg"
                        className="flex-1 h-12 font-bold rounded-2xl gap-2"
                      >
                        Submit Application <Send size={16} />
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="lg"
                        onClick={handleClose}
                        className="h-12 px-6 rounded-2xl font-bold"
                      >
                        Cancel
                      </Button>
                    </div>

                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ApplyModal;