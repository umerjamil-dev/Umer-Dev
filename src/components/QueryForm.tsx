import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2, Mail, Phone, MapPin, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import axios from "axios";
import { toast } from "sonner";

const QueryForm = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    full_name: "",
    company: "",
    email: "",
    phone: "",
    requirements: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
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
        setFormData({
          full_name: "",
          company: "",
          email: "",
          phone: "",
          requirements: "",
        });
      } else {
        toast.error("Failed to send message. Please try again later.");
      }
    } catch (error) {
      console.error("Error sending email:", error);
      toast.error("An error occurred while sending your message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="query" className="py-24 bg-white relative overflow-hidden border-t border-border">
      {/* Subtle decorative background element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-muted/30 -skew-x-12 translate-x-1/2 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Column: Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-12"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-[10px] font-bold uppercase tracking-widest text-secondary mb-6">
                <div className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
                Contact Experts
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-black text-foreground mb-6 leading-tight tracking-tight">
                Let's <span className="text-secondary italic underline decoration-secondary/30 underline-offset-8">build</span> <br /> something great.
              </h2>
              <p className="text-muted-foreground text-lg max-w-md leading-relaxed">
                Have a project in mind or need technical consultation? Our solution architects are ready to help you navigate your digital journey.
              </p>
            </div>

            <div className="space-y-8">
              {[
                { icon: Mail, title: "Email Us", value: "info@processiqtech.com" },
                { icon: Phone, title: "Call Us", value: "+1 281-874-8480" },
                { icon: MapPin, title: "Visit Us", value: "Office 3114B, World Trade Center,  3rd Floor,  Giga Mall,  GT Road,  DHA Phase II. Islamabad 44000" }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-5 group">
                  <div className="w-12 h-12 rounded-2xl bg-muted border border-border flex items-center justify-center text-foreground group-hover:bg-secondary group-hover:text-white group-hover:border-secondary transition-all duration-300">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <h4 className="text-foreground font-bold text-sm uppercase tracking-wide mb-1">{item.title}</h4>
                    <p className="text-muted-foreground font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Form */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-[2.5rem] border border-border shadow-xl shadow-muted p-8 md:p-12 relative overflow-hidden"
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-16"
                >
                  <div className="w-24 h-24 bg-secondary text-white rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-xl shadow-secondary/20">
                    <CheckCircle2 size={48} />
                  </div>
                  <h3 className="font-display text-3xl font-black text-foreground mb-4">Success!</h3>
                  <p className="text-muted-foreground mb-10 max-w-xs mx-auto text-lg italic">
                    Thank you. Our specialists will contact you within 24 business hours.
                  </p>
                  <Button 
                    onClick={() => setSubmitted(false)}
                    variant="outline"
                    className="rounded-xl px-8 border-border hover:bg-muted font-bold"
                  >
                    Send Another message
                  </Button>
                </motion.div>
              ) : (
                <>
                  <div className="mb-10">
                    <h3 className="font-display text-3xl font-black text-foreground mb-3 font-display">Send Inquiry</h3>
                    <p className="text-muted-foreground italic">Fill out the form and we'll get started.</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-7">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/80 ml-1">Full Name</label>
                        <Input 
                          name="full_name"
                          value={formData.full_name}
                          onChange={handleChange}
                          placeholder="Full Name" 
                          required 
                          className="bg-muted/30 border-none rounded-xl focus-visible:ring-1 focus-visible:ring-secondary h-12 px-5"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/80 ml-1">Company</label>
                        <Input 
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="Organization Name" 
                          className="bg-muted/30 border-none rounded-xl focus-visible:ring-1 focus-visible:ring-secondary h-12 px-5"
                        />
                      </div>
                    </div>
                    
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/80 ml-1">Email Address</label>
                        <Input 
                          type="email" 
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="name@company.com" 
                          required 
                          className="bg-muted/30 border-none rounded-xl focus-visible:ring-1 focus-visible:ring-secondary h-12 px-5"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/80 ml-1">Phone Number</label>
                        <Input 
                          type="tel" 
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+1 281-874-8480" 
                          className="bg-muted/30 border-none rounded-xl focus-visible:ring-1 focus-visible:ring-secondary h-12 px-5"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/80 ml-1">Requirements</label>
                      <Textarea 
                        name="requirements"
                        value={formData.requirements}
                        onChange={handleChange}
                        placeholder="Tell us about your requirements..." 
                        rows={4} 
                        required 
                        className="bg-muted/30 border-none rounded-2xl focus-visible:ring-1 focus-visible:ring-secondary px-5 py-4 resize-none"
                      />
                    </div>

                    <Button 
                      type="submit" 
                      size="lg" 
                      disabled={loading}
                      className="w-full h-14 bg-secondary text-white hover:bg-secondary/90 rounded-2xl font-black text-base transition-all active:scale-[0.98] shadow-lg shadow-secondary/10 flex gap-3"
                    >
                      {loading ? (
                        <>Processing... <Loader2 className="animate-spin" size={18} /></>
                      ) : (
                        <>Process Inquiry <Send size={18} /></>
                      )}
                    </Button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QueryForm;
