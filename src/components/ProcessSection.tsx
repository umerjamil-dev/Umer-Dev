import { motion } from "framer-motion";
import { ClipboardCheck, Settings, Users, Headset } from "lucide-react";

const steps = [
  {
    icon: ClipboardCheck,
    title: "Needs Assessment",
    desc: "We analyze your specific business challenges and local compliance requirements to map out the perfect HRMS & CRM strategy.",
  },
  {
    icon: Settings,
    title: "Tailored Setup",
    desc: "Our experts configure your ProcessIQ modules, ensuring seamless integration with your existing workflows and data.",
  },
  {
    icon: Users,
    title: "Team Training",
    desc: "We provide comprehensive on-site or remote training sessions to ensure your team is fully equipped and confident.",
  },
  {
    icon: Headset,
    title: "Local Support",
    desc: "Access 24/7 dedicated local assistance and regular system updates to keep your business running smoothly.",
  },
];

const ProcessSection = () => {
  return (
    <section id="process" className="py-24 bg-background relative overflow-hidden">
      {/* Subtle background detail */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-secondary/5 -skew-x-12 translate-x-1/2 pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mb-20">
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-secondary font-display font-medium tracking-wider uppercase text-sm mb-4 block"
          >
            Our Implementation Roadmap
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6"
          >
            Digital Transformation, <span className="text-secondary">Simplified</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-lg"
          >
            We don't just provide software; we partner with you to ensure a successful transition to efficient, automated operations.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
              className="group"
            >
              <div className="h-full p-8 rounded-2xl bg-card border border-border/50 hover:border-secondary/40 hover:shadow-xl hover:shadow-secondary/5 transition-all duration-300 relative overflow-hidden">
                {/* Step Number Background */}
                <div className="absolute right-4 -top-1 text-8xl font-display font-bold text-secondary/5 select-none transition-colors group-hover:text-secondary/10">
                  {i + 1}
                </div>
                
                <div className="mb-6 relative">
                  <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-secondary-foreground transition-all duration-500">
                    <step.icon size={28} strokeWidth={1.5} />
                  </div>
                </div>
                
                <h3 className="font-display text-xl font-bold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed relative z-10">
                  {step.desc}
                </p>

                {/* Bottom line detail */}
                <div className="absolute bottom-0 left-0 w-0 h-1 bg-secondary transition-all duration-500 group-hover:w-full" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
