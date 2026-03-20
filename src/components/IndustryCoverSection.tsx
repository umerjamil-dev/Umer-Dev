import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Building2, Scissors, Phone, Factory, Pill, GraduationCap, ShoppingBag, Truck } from "lucide-react";

const coverIndustries = [
  { icon: Building2, name: "Real Estate", slug: "real-estate", color: "#0ea5e9" },
  { icon: Scissors, name: "Salon & Spa", slug: "salon-spa", color: "#f59e0b" },
  { icon: Phone, name: "Call Centers", slug: "call-centers", color: "#8b5cf6" },
  { icon: Factory, name: "Manufacturing", slug: "manufacturing", color: "#ef4444" },
  { icon: Pill, name: "Pharma", slug: "pharma-healthcare", color: "#10b981" },
  { icon: GraduationCap, name: "Education", slug: "education", color: "#3b82f6" },
  { icon: ShoppingBag, name: "Retail", slug: "retail-ecommerce", color: "#ec4899" },
  { icon: Truck, name: "Logistics", slug: "logistics-distribution", color: "#f97316" },
];

const IndustryCoverSection = () => (
  <section className="py-20" style={{ background: "var(--section-gradient)" }}>
    <div className="container mx-auto px-4">
      <div className="text-center mb-14">
        <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
          Wide Coverage
        </span>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
          Industries We Cover
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          From startups to enterprises, we serve diverse industries with tailored HRMS & CRM solutions.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-4xl mx-auto">
        {coverIndustries.map((ind, i) => (
          <motion.div
            key={ind.name}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
          >
            <Link
              to={`/industries/${ind.slug}`}
              className="group flex flex-col items-center gap-3 p-5 rounded-2xl bg-card border border-border/50 hover:shadow-lg hover:border-border transition-all duration-300"
            >
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110"
                style={{ backgroundColor: `${ind.color}15` }}
              >
                <ind.icon size={30} style={{ color: ind.color }} strokeWidth={1.5} />
              </div>
              <span className="text-sm font-semibold text-foreground">{ind.name}</span>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default IndustryCoverSection;
