import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { industries } from "@/data/industries";

const IndustriesSection = () => (
  <section id="industries" className="py-24 bg-background">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
          Industry Solutions
        </span>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
          Industries We Cover
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Our HRMS & CRM adapts to the unique workflows of your industry for small and large SMEs.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {industries.map((ind, i) => (
          <motion.div
            key={ind.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
          >
            <Link
              to={`/industries/${ind.slug}`}
              className="group block p-6 rounded-xl bg-card border border-border/50 hover:border-secondary/40 hover:shadow-md transition-all duration-300 text-center h-full"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-secondary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                <ind.icon size={28} className="text-secondary" strokeWidth={1.5} />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-2">{ind.name}</h3>
              <p className="text-muted-foreground text-xs leading-relaxed mb-3">{ind.desc}</p>
              <span className="inline-flex items-center gap-1 text-secondary text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                Learn More <ArrowRight size={12} />
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default IndustriesSection;
