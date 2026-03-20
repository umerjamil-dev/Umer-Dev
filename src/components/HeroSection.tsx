import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section
      className="relative min-h-[90vh] flex items-center pt-16 overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(135deg, hsl(215 50% 15% / 0.93) 0%, hsl(210 40% 22% / 0.9) 50%, hsl(195 45% 25% / 0.88) 100%), url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 text-secondary text-sm font-medium mb-6">
              For Small & Large SMEs
            </span>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-primary-foreground leading-tight mb-6">
              Streamline Your <span className="text-secondary">HR</span> & <span className="text-accent">Sales</span> Operations
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/70 mb-8 max-w-2xl">
              ProcessIQ Tech delivers powerful HRMS and CRM solutions for businesses of all sizes. From payroll to pipeline we've got you covered.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 mb-10"
          >
            <Link to="/get-started">
              <Button size="lg" variant="secondary" className="text-base font-semibold gap-2">
                Request a Demo <ArrowRight size={18} />
              </Button>
            </Link>
            <Link to="/services">
              <Button size="lg" variant="outline" className="text-base text-black font-semibold border-primary-foreground/30 hover:bg-primary-foreground/10">
                Our Services
              </Button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-6 text-primary-foreground/60 text-sm"
          >
            {["Compliant & Secure", "Local Support", "Cloud & On-Premise"].map((item) => (
              <span key={item} className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-secondary" /> {item}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
