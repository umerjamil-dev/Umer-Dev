import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, TrendingUp, Settings } from "lucide-react";
import hrmsImg from "@/assets/service-hrms.jpg";
import crmImg from "@/assets/service-crm.jpg";

const products = [
  {
    icon: Users,
    title: "HRMS",
    subtitle: "Human Resource Management",
    description: "Complete HR suite attendance, payroll, leave management, employee lifecycle, EOBI & tax compliance built-in.",
    features: ["Payroll & Tax", "Attendance & Biometric", "Leave Management", "Performance Reviews"],
    color: "text-secondary",
    image: hrmsImg,
  },
  {
    icon: TrendingUp,
    title: "CRM",
    subtitle: "Customer Relationship Management",
    description: "Track leads, close deals, and manage customer relationships with a CRM designed for modern sales teams.",
    features: ["Lead Pipeline", "WhatsApp Integration", "Invoice Generation", "Sales Analytics"],
    color: "text-accent",
    image: crmImg,
  },
  {
    icon: Settings,
    title: "Services",
    subtitle: "Custom Solutions & Consulting",
    description: "We help businesses digitize operations with custom software development, ERP integration, and IT consulting.",
    features: ["Custom Development", "ERP Integration", "IT Consulting", "Training & Support"],
    color: "text-primary",
    image:'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29uc3VsdGluZ3xlbnwwfHwwfHx8MA%3D%3D',
  },
];

const ProductsSection = () => {
  return (
    <section id="products" className="py-24" style={{ background: "var(--section-gradient)" }}>
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Products & Services
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Everything your business needs to manage people, win customers, and scale operations.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, i) => (
            <motion.div
              key={product.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-border/50 overflow-hidden" style={{ boxShadow: "var(--card-glow)" }}>
                {product.image && (
                  <div className="aspect-video overflow-hidden">
                    <img src={product.image} alt={product.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                  </div>
                )}
                <CardHeader>
                  <product.icon size={36} className={product.color} strokeWidth={1.5} />
                  <CardTitle className="font-display text-2xl mt-3">{product.title}</CardTitle>
                  <CardDescription className="text-sm font-medium">{product.subtitle}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6">{product.description}</p>
                  <ul className="space-y-2 mb-6">
                    {product.features.map((f) => (
                      <li key={f} className="text-sm text-foreground/80 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                        {f}
                      </li>
                    ))}
                  </ul>
                 <Link to={'/services'}><Button variant="outline" className="w-full">Learn More</Button></Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
