import { motion } from "framer-motion";

const stats = [
  { value: "200+", label: "Businesses Served" },
  { value: "50K+", label: "Employees Managed" },
  { value: "99.9%", label: "Uptime Guaranteed" },
  { value: "24/7", label: "Local Support" },
];

const StatsSection = () => (
  <section className="py-16 bg-primary">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="text-center"
          >
            <div className="font-display text-3xl md:text-4xl font-bold text-secondary mb-2">{stat.value}</div>
            <div className="text-primary-foreground/60 text-sm">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default StatsSection;
