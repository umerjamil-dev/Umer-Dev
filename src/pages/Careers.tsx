import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  MapPin,
  Clock,
  Users,
  Zap,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Star,
  Building2,
  GraduationCap,
  ChevronDown,
  ChevronUp,
  Send,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import ApplyModal from "@/components/ApplyModal";

/* ─────────────────────────────────────────────
   Job data
───────────────────────────────────────────── */
const JOBS = [
  {
    id: 1,
    title: "Project Manager",
    subtitle: "Software / CRM Projects",
    type: "Full-time · In-house",
    location: "On-site",
    industry: "Software Development / CRM Solutions",
    badge: "Now Hiring",
    summary:
      "We are looking for a skilled and organized Project Manager to manage and oversee our software development and CRM implementation projects. The ideal candidate should have strong leadership skills, the ability to coordinate with development teams, and experience in managing software-related projects from start to completion.",
    responsibilities: [
      "Plan, manage, and monitor software development projects.",
      "Coordinate with developers, designers, and clients to ensure smooth project execution.",
      "Define project scope, timeline, and deliverables.",
      "Track project progress and ensure deadlines are met.",
      "Communicate project updates with clients and internal teams.",
      "Identify risks and solve project-related issues.",
      "Ensure the final product meets client requirements and quality standards.",
    ],
    requirements: [
      "Bachelor's degree in Computer Science, IT, or a related field.",
      "Experience in software project management or a similar role.",
      "Knowledge of CRM systems, SaaS platforms, or software development lifecycle.",
      "Strong communication and leadership skills.",
      "Ability to manage multiple projects simultaneously.",
      "Familiarity with project management tools such as Jira, Trello, Asana, or ClickUp is a plus.",
    ],
  },
  {
    id: 2,
    title: "Microsoft Dynamics Consultant",
    subtitle: "Dynamics 365 / CRM & ERP",
    type: "Full-time",
    location: "On-site",
    industry: "Software / CRM / Enterprise Solutions",
    badge: "Now Hiring",
    summary:
      "We are seeking an experienced Microsoft Dynamics Consultant to join our team. The ideal candidate will help implement, customize, and optimize Microsoft Dynamics 365 solutions for our clients, ensuring they achieve maximum efficiency and ROI from their systems.",
    responsibilities: [
      "Implement, configure, and customize Microsoft Dynamics 365 (CRM/ERP) solutions according to client requirements.",
      "Analyze business processes and recommend Dynamics 365 solutions.",
      "Provide technical and functional expertise for Dynamics modules such as Sales, Marketing, Customer Service, or Finance & Operations.",
      "Collaborate with clients, project managers, and development teams to ensure successful project delivery.",
      "Conduct user training and support adoption of Dynamics 365 solutions.",
      "Troubleshoot issues and provide post-implementation support.",
    ],
    requirements: [
      "Bachelor's degree in Computer Science, Information Technology, Business, or related field.",
      "Proven experience as a Microsoft Dynamics Consultant.",
      "Strong understanding of Dynamics 365 modules, customization, workflows, and integrations.",
      "Experience with Power Platform (Power Apps, Power Automate, Power BI) is a plus.",
      "Excellent communication, analytical, and problem-solving skills.",
      "Ability to manage multiple client projects simultaneously.",
    ],
  },
  {
    id: 3,
    title: "Senior PHP Developer",
    subtitle: "Laravel / MySQL",
    type: "Full-time",
    location: "On-site",
    industry: "Software Development / Web Applications / CRM Solutions",
    badge: "Now Hiring",
    summary:
      "We are looking for an experienced Senior PHP Developer with strong expertise in Laravel and MySQL to join our software development team. The ideal candidate will design, develop, and maintain high-quality web applications and CRM solutions, ensuring performance, scalability, and security.",
    responsibilities: [
      "Develop and maintain web applications and CRM systems using PHP and Laravel framework.",
      "Design and manage MySQL databases with optimized queries.",
      "Collaborate with project managers, frontend developers, and designers to deliver high-quality solutions.",
      "Write clean, scalable, and maintainable code following best practices.",
      "Troubleshoot, debug, and upgrade existing applications.",
      "Ensure application security, performance, and responsiveness.",
      "Participate in code reviews and mentoring junior developers.",
    ],
    requirements: [
      "Bachelor's degree in Computer Science, Software Engineering, or related field.",
      "Proven experience as a PHP Developer with hands-on experience in Laravel framework.",
      "Strong experience with MySQL database design, queries, and optimization.",
      "Knowledge of REST APIs, MVC architecture, and version control (Git).",
      "Experience with front-end technologies (HTML, CSS, JavaScript, Vue.js or React) is a plus.",
      "Strong problem-solving skills and ability to work in a fast-paced environment.",
      "Good communication skills and team collaboration.",
    ],
  },
];

/* ─────────────────────────────────────────────
   Why Join cards
───────────────────────────────────────────── */
const PERKS = [
  {
    icon: Zap,
    title: "Fast-Paced Growth",
    desc: "Work on high-impact projects for growing SMEs and grow your career at the speed of the product.",
  },
  {
    icon: Users,
    title: "Collaborative Culture",
    desc: "A tight-knit team of engineers, designers, and strategists who care deeply about craft.",
  },
  {
    icon: ShieldCheck,
    title: "Stability & Trust",
    desc: "Full-time, in-house roles with clear ownership and a leadership team that listens.",
  },
  {
    icon: Star,
    title: "Meaningful Work",
    desc: "Your work directly shapes products used by real businesses every day.",
  },
];

/* ─────────────────────────────────────────────
   Component
───────────────────────────────────────────── */
const Careers = () => {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const toggle = (id: number) => setExpandedId((prev) => (prev === id ? null : id));
  const [applyJob, setApplyJob] = useState<{ id: number; title: string } | null>(null);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navbar />

      {/* ── 1. Hero ── */}
      <section className="relative pt-32 pb-24 overflow-hidden bg-primary">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,hsl(var(--secondary))_0%,transparent_50%)]" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 text-secondary text-sm font-semibold mb-6 tracking-widest uppercase">
              Join Our Team
            </span>
            <h1 className="font-display text-5xl md:text-7xl font-bold text-primary-foreground mb-8 leading-tight">
              Build the Future of <br />
              <span className="text-secondary">Intelligent Business Tech</span>
            </h1>
            <p className="text-xl text-primary-foreground/70 mb-10 leading-relaxed">
              We're growing fast and looking for driven individuals who want to
              do meaningful work — building HRMS and CRM products that matter.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#openings">
                <Button
                  size="lg"
                  variant="secondary"
                  className="h-14 px-8 text-lg font-bold"
                >
                  View Open Roles
                </Button>
              </a>
              <a href="#why-processiq">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-14 px-8 text-lg border-primary-foreground/20 text-black hover:bg-primary-foreground/10"
                >
                  Why ProcessIQ?
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── 2. Why Join ── */}
      <section id="why-processiq" className="py-24 bg-card relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-secondary font-bold tracking-[0.2em] uppercase text-xs mb-4 block">
              Our Culture
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Why Builders Choose{" "}
              <span className="text-secondary italic">ProcessIQ</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              We're not just another software house. We're a product company
              with a mission — and we invest in the people who carry it forward.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PERKS.map((perk, i) => (
              <motion.div
                key={perk.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-[2rem] bg-background border border-border/50 hover:border-secondary/30 transition-colors group"
              >
                <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center mb-6 border border-secondary/20 group-hover:scale-110 transition-transform">
                  <perk.icon size={26} className="text-secondary" />
                </div>
                <h4 className="font-bold text-lg mb-2">{perk.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {perk.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. Open Positions ── */}
      <section id="openings" className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center text-center mb-16">
            <span className="text-secondary font-bold tracking-[0.2em] uppercase text-xs mb-4">
              Open Positions
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-bold">
              Current{" "}
              <span className="text-secondary italic">Openings</span>
            </h2>
            <div className="w-24 h-1 bg-secondary/30 mt-8 rounded-full" />
          </div>

          {/* Job Cards */}
          <div className="max-w-4xl mx-auto space-y-8">
            {JOBS.map((job, idx) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="rounded-[3rem] border border-border/60 bg-card overflow-hidden shadow-xl hover:shadow-secondary/5 transition-shadow duration-500">
                  {/* Card Header */}
                  <div className="p-10 md:p-12 bg-primary relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10 pointer-events-none">
                      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle,hsl(var(--secondary))_0%,transparent_60%)] translate-x-1/2 -translate-y-1/2" />
                    </div>
                    <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                      <div className="flex items-start gap-5">
                        <div className="w-16 h-16 rounded-2xl bg-secondary/20 border border-secondary/30 flex items-center justify-center shrink-0">
                          <Briefcase size={28} className="text-secondary" />
                        </div>
                        <div>
                          <span className="inline-block px-3 py-1 rounded-full bg-secondary/20 text-secondary text-xs font-bold tracking-wider uppercase mb-2">
                            {job.badge}
                          </span>
                          <h3 className="text-primary-foreground font-display text-2xl md:text-3xl font-bold leading-tight">
                            {job.title}
                          </h3>
                          <p className="text-primary-foreground/60 text-base mt-1">
                            {job.subtitle}
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-3">
                        <span className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary-foreground/10 text-primary-foreground/80 text-sm font-medium">
                          <Clock size={14} /> {job.type}
                        </span>
                        <span className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary-foreground/10 text-primary-foreground/80 text-sm font-medium">
                          <MapPin size={14} /> {job.location}
                        </span>
                        <span className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary-foreground/10 text-primary-foreground/80 text-sm font-medium">
                          <Building2 size={14} /> {job.industry}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-10 md:p-12 space-y-10">
                    {/* Summary */}
                    <p className="text-muted-foreground text-lg leading-relaxed border-l-4 border-secondary/40 pl-6 italic">
                      "{job.summary}"
                    </p>

                    {/* Toggle Details */}
                    <button
                      onClick={() => toggle(job.id)}
                      className="flex items-center gap-3 text-secondary font-bold text-sm tracking-wider uppercase hover:opacity-80 transition-opacity"
                    >
                      {expandedId === job.id ? (
                        <>
                          <ChevronUp size={18} /> Collapse Details
                        </>
                      ) : (
                        <>
                          <ChevronDown size={18} /> Show Full Details
                        </>
                      )}
                    </button>

                    {expandedId === job.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        className="grid md:grid-cols-2 gap-10"
                      >
                        {/* Responsibilities */}
                        <div className="space-y-5">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="w-8 h-8 rounded-xl bg-secondary/10 flex items-center justify-center">
                              <CheckCircle2 size={16} className="text-secondary" />
                            </div>
                            <h4 className="font-bold text-lg">Responsibilities</h4>
                          </div>
                          <ul className="space-y-3">
                            {job.responsibilities.map((r) => (
                              <li key={r} className="flex gap-3 items-start text-sm text-muted-foreground">
                                <ArrowRight size={15} className="text-secondary mt-0.5 shrink-0" />
                                <span>{r}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Requirements */}
                        <div className="space-y-5">
                          <div className="flex items-center gap-3 mb-2">
                            <div className="w-8 h-8 rounded-xl bg-secondary/10 flex items-center justify-center">
                              <GraduationCap size={16} className="text-secondary" />
                            </div>
                            <h4 className="font-bold text-lg">Requirements</h4>
                          </div>
                          <ul className="space-y-3">
                            {job.requirements.map((req) => (
                              <li key={req} className="flex gap-3 items-start text-sm text-muted-foreground">
                                <ArrowRight size={15} className="text-secondary mt-0.5 shrink-0" />
                                <span>{req}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}

                    {/* Apply CTA */}
                    <div className="pt-4 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-6">
                      <p className="text-muted-foreground text-sm">
                        Interested? Send your CV and a short intro to{" "}
                        <a
                          href="mailto:careers@processiq.pk"
                          className="text-secondary font-semibold hover:underline"
                        >
                          careers@processiq.pk
                        </a>
                      </p>
                      <button onClick={() => setApplyJob({ id: job.id, title: `${job.title} — ${job.subtitle}` })}>
                        <Button
                          size="lg"
                          variant="secondary"
                          className="h-12 px-8 font-bold gap-2 rounded-2xl"
                        >
                          Apply Now <Send size={16} />
                        </Button>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. Implementation Pathway style — "Our Hiring Process" ── */}
      <section className="py-32 bg-card relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center text-center mb-24">
            <span className="text-secondary font-bold tracking-[0.2em] uppercase text-xs mb-4">
              What to Expect
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-bold">
              The Hiring{" "}
              <span className="text-secondary italic">Journey</span>
            </h2>
            <div className="w-24 h-1 bg-secondary/30 mt-8 rounded-full" />
          </div>

          <div className="relative max-w-6xl mx-auto">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-secondary/50 via-secondary/20 to-transparent md:-translate-x-1/2" />

            <div className="space-y-24">
              {[
                {
                  title: "Application Review",
                  desc: "We personally review every application. If your profile fits, you'll hear from us within 3–5 business days.",
                },
                {
                  title: "Screening Call",
                  desc: "A 20-minute call with our team lead to understand your background, goals, and how you approach project challenges.",
                },
                {
                  title: "Technical Interview",
                  desc: "A focused discussion on real-world scenarios — we care about how you think, not just what you've memorized.",
                },
                {
                  title: "Offer & Onboarding",
                  desc: "A transparent offer, a clear onboarding plan, and a team excited to have you hit the ground running.",
                },
              ].map((step, i) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  className={`relative flex items-center md:justify-between ${
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-secondary rounded-full -translate-x-1.5 md:-translate-x-1.5 z-20 shadow-[0_0_15px_hsl(var(--secondary))] opacity-80" />

                  <div
                    className={`hidden md:block absolute top-0 ${
                      i % 2 === 0 ? "right-[55%]" : "left-[55%]"
                    } opacity-[0.03] select-none pointer-events-none`}
                  >
                    <span className="text-[12rem] font-display font-black leading-none">
                      {i + 1}
                    </span>
                  </div>

                  <div className="ml-12 md:ml-0 md:w-[45%] group">
                    <div className="relative p-10 rounded-[2.5rem] bg-background border border-border/50 hover:border-secondary/30 hover:shadow-2xl hover:shadow-secondary/5 transition-all duration-500">
                      <div className="flex items-center gap-4 mb-6">
                        <span className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary font-black text-lg">
                          0{i + 1}
                        </span>
                        <h4 className="text-2xl font-bold group-hover:text-secondary transition-colors line-clamp-1">
                          {step.title}
                        </h4>
                      </div>
                      <p className="text-muted-foreground leading-relaxed text-lg italic">
                        "{step.desc}"
                      </p>
                      <div className="mt-8 flex gap-2">
                        <div className="h-1 w-8 bg-secondary/20 rounded-full" />
                        <div className="h-1 w-2 bg-secondary/20 rounded-full" />
                      </div>
                    </div>
                  </div>

                  <div className="hidden md:block md:w-[45%]" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. CTA ── */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="p-12 md:p-20 rounded-[4rem] bg-secondary text-secondary-foreground text-center relative overflow-hidden shadow-2xl"
          >
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-[100px]" />
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-accent/20 rounded-full blur-[100px]" />

            <h2 className="font-display text-4xl md:text-6xl font-black mb-8 relative z-10">
              Don't See a Fit? Reach Out Anyway.
            </h2>
            <p className="text-xl opacity-80 mb-12 max-w-2xl mx-auto relative z-10">
              We're always on the lookout for exceptional talent. Drop us a line
              and tell us what you bring to the table.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
              <a href="mailto:careers@processiq.pk">
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 h-16 px-12 text-xl rounded-2xl gap-2"
                >
                  Send an Open Application <ArrowRight size={20} />
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <ApplyModal
        isOpen={!!applyJob}
        onClose={() => setApplyJob(null)}
        jobTitle={applyJob?.title ?? ""}
      />

      <Footer />
    </div>
  );
};

export default Careers;