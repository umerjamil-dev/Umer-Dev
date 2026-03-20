import { motion } from "framer-motion";
import { Shield, Zap, Globe, Headphones, Database, Smartphone } from "lucide-react";

const features = [
  { icon: Shield, title: "Fully Compliant", desc: "Built to meet regulatory standards including tax filing and banking compliance." },
  { icon: Zap, title: "Lightning Fast", desc: "Optimized for performance across all environments and network conditions." },
  { icon: Globe, title: "Multi-Language", desc: "Full bilingual support including Urdu and English for your entire team." },
  { icon: Headphones, title: "Dedicated Support", desc: "Dedicated local support team available around the clock." },
  { icon: Database, title: "Cloud & On-Premise", desc: "Choose cloud hosting or on-premise deployment for full data control." },
  { icon: Smartphone, title: "Mobile Ready", desc: "Access your HRMS and CRM from any device, anywhere." },
];

const FeaturesSection = () => (
  <section id="services" className="py-24 bg-background">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
          Why Businesses Choose Us
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Purpose-built for the unique needs of small and large SMEs.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="flex gap-4 p-6 rounded-xl bg-card border border-border/50 hover:border-secondary/30 transition-colors"
          >
            <f.icon size={28} className="text-secondary shrink-0 mt-1" strokeWidth={1.5} />
            <div>
              <h3 className="font-display font-semibold text-foreground mb-1">{f.title}</h3>
              <p className="text-muted-foreground text-sm">{f.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturesSection;
