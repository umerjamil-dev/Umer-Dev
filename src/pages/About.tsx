import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Users,
  Target,
  Lightbulb,
  Rocket,
  ShieldCheck,
  Globe,
  Handshake,
  Cpu,
  ArrowRight,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import GetStartedModal from "@/components/GetStartedModal";
import about1 from "@/assets/about1.png";
import about2 from "@/assets/about2.png";

const About = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />

      {/* 1. AboutHero */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-primary">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-secondary/30 rounded-full blur-3xl" />
          <div className="absolute top-1/2 -right-24 w-80 h-80 bg-accent/20 rounded-full blur-3xl animate-pulse" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-5xl md:text-7xl font-bold text-primary-foreground mb-6"
          >
            Engineering the{" "}
            <span className="text-secondary text-glow">Future</span> of
             SMEs
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-primary-foreground/70 max-w-3xl mx-auto leading-relaxed"
          >
            At ProcessIQ Tech, we're dedicated to bridging the technological gap
            for businesses through local expertise and world-class innovation.
          </motion.p>
        </div>
      </section>

      {/* 2. OurStory */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center border-b border-border/50 pb-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="font-display text-4xl font-bold">Our Story</h2>
              <p className="text-muted-foreground leading-relaxed">
                Founded with a mission to empower local businesses, ProcessIQ
                Tech began as a small team of passionate engineers in Karachi.
                We noticed that many SMEs struggled with expensive, generic
                Western software that didn't align with local business cultures
                or tax regulations.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We listened to hundreds of business owners, studied their daily
                operations, and built a platform that handles the complexity so
                they don't have to.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl "
            >
              <img
                src={about1}
                alt="Our Team Working"
                className="object-cover w-full h-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. CoreValues */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold mb-4">
              Values That Define Us
            </h2>
            <div className="w-20 h-1 bg-secondary mx-auto rounded-full" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Lightbulb,
                title: "Innovation First",
                desc: "We constantly push code to stay ahead of market trends.",
              },
              {
                icon: ShieldCheck,
                title: "Unwavering Trust",
                desc: "Your data security and privacy are our top priorities.",
              },
              {
                icon: Target,
                title: "SME Centric",
                desc: "Built specifically to tackle the challenges of  businesses.",
              },
              {
                icon: Rocket,
                title: "Excellence",
                desc: "We deliver feature-rich solutions without compromising on quality.",
              },
            ].map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl bg-secondary/5 border border-secondary/10 hover:bg-secondary/10 transition-all duration-300 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary mb-6 group-hover:scale-110 transition-transform">
                  <v.icon size={30} />
                </div>
                <h3 className="font-display text-xl font-bold mb-3">
                  {v.title}
                </h3>
                <p className="text-muted-foreground text-sm">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* 4. Why Choose Us (Refined Layout) */}
      <section className="py-32 bg-background relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Top Left: Headline & Badge */}
            <div className="space-y-8 lg:pt-10">
              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-2 text-primary text-sm font-black tracking-tight"
                >
                  <ArrowRight size={18} className="text-secondary" />
                  <span className="uppercase tracking-[0.2em]">
                    Why Choose Us
                  </span>
                </motion.div>
                <h2 className="font-display text-5xl md:text-7xl font-black leading-[1.05] tracking-tight text-primary">
                  Unlock the potential <br /> of your{" "}
                  <span className="text-secondary italic">business.</span>
                </h2>
                <p className="text-muted-foreground text-lg max-w-xl leading-relaxed italic opacity-80">
                  We simplify complex IT solutions, optimize processes, and
                  enhance customer experiences to help your business grow
                  smarter and faster.
                </p>
              </div>
            </div>

            {/* Top Right: Image Container */}
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="rounded-[3rem] overflow-hidden shadow-2xl relative z-0 aspect-[4/3] lg:aspect-auto lg:h-[500px]"
              >
                <img
                  src={about2}
                  alt="ProcessIQ Strategy Session"
                  className="w-full h-full object-cover  transition-all duration-1000 scale-105 hover:scale-100"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 via-transparent to-transparent opacity-60" />
              </motion.div>
            </div>

            {/* Bottom Left: Brand Card (Spans across grid) */}
            <div className="relative lg:-mt-40 z-10">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-primary p-10 md:p-14 rounded-[3.5rem] shadow-[-30px_30px_80px_-20px_rgba(0,0,0,0.4)] relative overflow-hidden border-b-8 border-secondary"
              >
                {/* Backdrop Pattern */}
                <div className="absolute inset-0 opacity-5 pointer-events-none">
                  <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-secondary via-transparent to-transparent" />
                </div>

                <div className="space-y-10 relative z-10">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-secondary rounded-2xl flex items-center justify-center font-black text-primary text-2xl shadow-xl shadow-secondary/20 rotate-3">
                      IQ
                    </div>
                    <div className="font-display text-3xl font-black text-primary-foreground tracking-tighter">
                      PROCESS<span className="text-secondary">IQ</span> TECH
                    </div>
                  </div>

                  <div className="space-y-5">
                    <h4 className="text-primary-foreground font-bold text-3xl leading-tight">
                      Best Creative IT Agency And{" "}
                      <span className="text-secondary italic">Solutions</span>{" "}
                      Since 2005.
                    </h4>
                    <p className="text-primary-foreground/40 text-sm leading-relaxed max-w-md">
                      PROCESS IQ TECH has been delivering innovative IT
                      solutions and creative digital services since 2005. We
                      combine technology expertise with strategic insight to
                      help businesses grow.
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-primary-foreground/10">
                    <div className="flex flex-col">
                      <span className="text-secondary font-black text-6xl leading-none">
                        # 1
                      </span>
                      <span className="text-primary-foreground/20 text-[10px] uppercase font-bold tracking-[0.3em] mt-2">
                        Premium Partner
                      </span>
                    </div>
                    <Link to="/about">
                      <Button
                        variant="outline"
                        className="rounded-full h-16 px-10 border-secondary/20 bg-secondary/5 text-secondary hover:bg-secondary hover:text-primary transition-all duration-500 font-bold text-xs tracking-widest uppercase"
                      >
                        ABOUT MORE
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Bottom Right: Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 lg:pl-10 lg:pt-10">
              {[
                {
                  label: "STRATEGY",
                  val: 70,
                  desc: "Crafting effective strategies that align technology with your business goals.",
                },
                {
                  label: "AUDIENCE",
                  val: 98,
                  desc: "Understanding your audience to deliver tailored and impactful experiences.",
                },
              ].map((metric, i) => (
                <div key={metric.label} className="space-y-5 group">
                  <div className="flex items-center gap-6">
                    <div className="relative w-24 h-24 shrink-0 transition-transform duration-500 group-hover:scale-110">
                      <svg className="w-24 h-24 -rotate-90">
                        <circle
                          cx="48"
                          cy="48"
                          r="42"
                          className="stroke-secondary/10 fill-none"
                          strokeWidth="6"
                        />
                        <motion.circle
                          cx="48"
                          cy="48"
                          r="42"
                          className="stroke-secondary fill-none"
                          strokeWidth="6"
                          initial={{ strokeDasharray: "0 264" }}
                          whileInView={{
                            strokeDasharray: `${(metric.val / 100) * 264} 264`,
                          }}
                          viewport={{ once: true }}
                          transition={{ duration: 2, delay: i * 0.3 }}
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-2xl font-black text-primary">
                          {metric.val}%
                        </span>
                      </div>
                    </div>
                    <h5 className="font-display text-xl font-black text-primary tracking-tight group-hover:text-secondary transition-colors uppercase">
                      {metric.label}
                    </h5>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed border-l-2 border-secondary/20 pl-4 py-1">
                    {metric.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. ImpactSection */}
      <section className="py-24 bg-background border-y border-border/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { val: "250+", label: "Leading Brands" },
              { val: "10K+", label: "Active Users" },
              { val: "99%", label: "Client Retention" },
              { val: "10+", label: "Major Cities" },
            ].map((stat, i) => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-5xl font-extrabold text-secondary mb-2">
                  {stat.val}
                </div>
                <div className="text-muted-foreground uppercase tracking-widest text-xs font-bold">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Technology Ecosystem (Redesigned) */}

      {/* 7. SMEFocus */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground">
              The Strength of Our Clients is Our Motivation
            </h2>
            <p className="text-primary-foreground/70 text-lg leading-relaxed">
              SMEs deserve better software. We built ProcessIQ to give growing
              businesses the same tools as the world's largest companies without
              the enterprise price tag.
            </p>
            <div className="flex flex-wrap justify-center gap-12 pt-10 border-t border-primary-foreground/10">
              <div className="text-center group">
                <Users
                  size={32}
                  className="mx-auto mb-4 text-secondary group-hover:scale-125 transition-transform"
                />
                <div className="text-secondary font-bold">100% Focused</div>
                <div className="text-primary-foreground/40 text-xs">
                  on Local Needs
                </div>
              </div>
              <div className="text-center group">
                <Handshake
                  size={32}
                  className="mx-auto mb-4 text-secondary group-hover:scale-125 transition-transform"
                />
                <div className="text-secondary font-bold">24/7 Dedicated</div>
                <div className="text-primary-foreground/40 text-xs">
                  On-ground Support
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. JoinUsCTA */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="p-12 md:p-20 rounded-[3rem] bg-secondary text-secondary-foreground text-center relative overflow-hidden shadow-2xl group"
          >
            <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:rotate-12 transition-transform">
              <Users size={200} />
            </div>
            <h2 className="font-display text-4xl md:text-6xl font-black mb-8 relative z-10">
              Ready to build the <br /> future with us?
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
              <Link to="/get-started">
                <Button
                  size="lg"
                  variant="default"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 h-16 px-10 text-lg rounded-2xl gap-2 shadow-lg"
                >
                  Book a Consultation <ArrowRight size={20} />
                </Button>
              </Link>
              <Link to="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary/10 h-16 px-10 text-lg rounded-2xl font-bold"
                >
                  View Open Positions
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <GetStartedModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      <Footer />
    </div>
  );
};

export default About;
