import { Building2, Scissors, Phone, Factory, Pill, GraduationCap, ShoppingBag, Truck, Search, Settings, Users, TrendingUp } from "lucide-react";

export interface FrameworkStep {
  title: string;
  desc: string;
}

export interface PainPoint {
  problem: string;
  solution: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  desc: string;
}

export interface Stat {
  val: string;
  label: string;
}

export interface Industry {
  icon: any;
  name: string;
  slug: string;
  desc: string;
  heroDesc: string;
  image: string;
  features: string[];
  benefits: string[];
  color: string;
  // Extended fields
  painPoints: PainPoint[];
  processSteps: ProcessStep[];
  frameworkSteps: FrameworkStep[];
  stats: Stat[];
  overviewTitle: string;
  overviewDesc: string;
  // Optional — populated per industry from uploaded content
  targetBusinesses?: string[];
  whyChoose?: string[];
}

export const industries: Industry[] = [
  {
    icon: Building2,
    name: "Real Estate",
    slug: "real-estate",
    desc: "Property management, lead tracking & client follow-ups",
    heroDesc: "Manage properties, track leads, and close deals faster with a CRM and HRMS built for real estate agencies and developers.",
    image: "/src/assets/industry-realestate.jpg",
    color: "text-secondary",
    features: [
      "Property Listing Management",
      "Lead Pipeline & Follow-ups",
      "Agent Performance Tracking",
      "Commission Calculations",
      "Client Communication Logs",
      "Document Management",
    ],
    benefits: [
      "Close 40% more deals with automated follow-ups",
      "Track every lead from inquiry to closing",
      "Manage agent commissions and payroll seamlessly",
    ],
    overviewTitle: "The Complete Real Estate Operating System",
    overviewDesc:
      "Real estate is a relationship business — but without the right systems, deals slip through the cracks. ProcessIQ centralizes every property listing, lead, agent, and commission into one intelligent dashboard so your team can focus on closing, not chasing paperwork.",
    painPoints: [
      { problem: "Leads Going Cold", solution: "Automated follow-up sequences ensure every inquiry gets a timely response, keeping prospects warm throughout the buying cycle." },
      { problem: "Agent Accountability Gaps", solution: "Real-time KPI dashboards show exactly which agents are performing, how many calls they've made, and what their conversion rates look like." },
      { problem: "Commission Disputes", solution: "Transparent, automated commission calculations tied to each deal eliminate errors and disputes at month-end." },
    ],
    processSteps: [
      { step: "01", title: "Lead Capture", desc: "Leads from portals, WhatsApp, and referrals flow into a single pipeline automatically." },
      { step: "02", title: "Property Matching", desc: "Smart filters match buyer requirements to available listings instantly." },
      { step: "03", title: "Follow-Up Automation", desc: "Scheduled reminders and WhatsApp messages keep clients engaged without manual effort." },
      { step: "04", title: "Deal Closure", desc: "Digital contracts, document storage, and commission calculation happen in one click." },
    ],
    frameworkSteps: [
      { title: "Audit & Discover", desc: "We map your existing lead sources, agent workflows, and property databases to identify every gap." },
      { title: "Bespoke Config", desc: "Custom fields for property type, location zones, and agent tiers are configured to your exact model." },
      { title: "Rapid Deploy", desc: "Your team is live within days — agents trained and pipelines running before the week is out." },
      { title: "Continuous Scale", desc: "As your portfolio grows, the platform scales — adding branches, agents, and listing categories effortlessly." },
    ],
    stats: [
      { val: "40%", label: "More Deals Closed" },
      { val: "3x", label: "Faster Follow-ups" },
      { val: "100%", label: "Commission Accuracy" },
      { val: "24/7", label: "Pipeline Visibility" },
    ],
  },

  {
    icon: Scissors,
    name: "Salon & Spa",
    slug: "salon-spa",
    desc: "Appointments, client management, billing & staff scheduling",
    heroDesc: "Run your spa or salon smoothly with a powerful all-in-one CRM. Manage appointments, clients, staff, payments, and marketing from one simple dashboard.",
    image: "/src/assets/industry-salon.jpg",
    color: "text-accent",
    features: [
      "Drag & Drop Booking Calendar",
      "Client Profiles & Visit History",
      "Online 24/7 Booking System",
      "Automated SMS/WhatsApp Reminders",
      "Billing, POS & Invoice Generation",
      "Staff Scheduling & Payroll",
      "Customer Loyalty Programs",
      "Revenue & Business Analytics",
    ],
    benefits: [
      "Reduce no-shows by 60% with automated reminders before every appointment",
      "Build lasting client relationships with full visit history, notes, and preferences on every profile",
      "Increase bookings automatically with a mobile-friendly 24/7 online booking system",
    ],
    overviewTitle: "Smart Management for Modern Beauty Businesses",
    overviewDesc:
      "Behind every great salon experience is an invisible system running flawlessly. ProcessIQ's Spa & Salon CRM handles appointments, client management, staff rosters, billing, and marketing from one simple dashboard — so your team can focus entirely on delivering exceptional service, not managing spreadsheets. Perfect for Beauty Salons, Hair Studios, Nail Salons, Spa & Wellness Centers, Skin Clinics, and Massage Centers.",
    painPoints: [
      {
        problem: "No-Shows & Missed Appointments",
        solution: "Automated WhatsApp and SMS reminders sent 24 hours and 1 hour before each appointment dramatically cut no-show rates and keep your calendar full.",
      },
      {
        problem: "Double Bookings & Scheduling Chaos",
        solution: "A drag-and-drop booking calendar with real-time availability prevents double bookings and makes it easy to track daily schedules at a glance.",
      },
      {
        problem: "Losing Track of Client Preferences",
        solution: "Every client gets a rich profile — visit history, preferred services, product notes, and special requests — enabling a truly personalized experience every time.",
      },
    ],
    processSteps: [
      {
        step: "01",
        title: "Client Books",
        desc: "Clients book 24/7 from your website or via WhatsApp — the system assigns the right staff and service slot instantly.",
      },
      {
        step: "02",
        title: "Auto Reminder Sent",
        desc: "Automated reminders go out 24 hrs and 1 hr before the appointment — reducing no-shows without any manual follow-up.",
      },
      {
        step: "03",
        title: "Service & Profile Update",
        desc: "After the visit, staff logs services rendered, products used, and client notes — all saved to the client profile automatically.",
      },
      {
        step: "04",
        title: "Bill, Loyalty & Rebook",
        desc: "Invoice is generated in one click, loyalty points are added, and a rebooking prompt is sent — keeping clients coming back.",
      },
    ],
    frameworkSteps: [
      {
        title: "Audit & Discover",
        desc: "We review your current booking method, service menu, staff structure, and client data to design the perfect workflow for your brand.",
      },
      {
        title: "Bespoke Config",
        desc: "Service categories, staff skill tags, loyalty tiers, pricing, and SMS templates are configured specifically for your salon or spa.",
      },
      {
        title: "Rapid Deploy",
        desc: "Your team is trained and accepting digital bookings within 48 hours of go-live — zero disruption to your existing operations.",
      },
      {
        title: "Continuous Scale",
        desc: "Open new branches, add services, run seasonal promotions, and grow your loyalty base — all without changing systems.",
      },
    ],
    stats: [
      { val: "60%", label: "Fewer No-Shows" },
      { val: "45%", label: "Higher Client Retention" },
      { val: "2x", label: "Rebooking Rate" },
      { val: "24/7", label: "Online Booking" },
    ],
    targetBusinesses: [
      "Beauty Salons",
      "Hair Studios",
      "Nail Salons",
      "Spa & Wellness Centers",
      "Skin Clinics",
      "Massage Centers",
    ],
    whyChoose: [
      "Easy to use interface — no training required for staff",
      "Cloud-based access from anywhere, any device",
      "Secure customer data with role-based access",
      "Real-time business reports and revenue analytics",
      "Dedicated support team available whenever you need",
    ],
  },

  {
    icon: Phone,
    name: "Call Centers",
    slug: "call-centers",
    desc: "Agent performance, call logging & customer pipelines",
    heroDesc: "Monitor agent performance, log calls automatically, and manage customer pipelines with purpose-built call center solutions.",
    image: "/src/assets/industry-callcenter.jpg",
    color: "text-secondary",
    features: [
      "Call Logging & Recording",
      "Agent KPI Dashboard",
      "Customer Pipeline Management",
      "Shift & Attendance Tracking",
      "Quality Assurance Scoring",
      "Real-time Reporting",
    ],
    benefits: [
      "Improve agent productivity by 35%",
      "Track every customer interaction end-to-end",
      "Automate shift scheduling and attendance",
    ],
    overviewTitle: "The Intelligence Layer for High-Volume Operations",
    overviewDesc:
      "Call centers live and die by efficiency. ProcessIQ gives supervisors real-time visibility into every agent, every call, and every pipeline — while automating the administrative load of shift management, attendance, and compliance reporting that kills productivity.",
    painPoints: [
      { problem: "Agent Performance Blind Spots", solution: "Live KPI dashboards show call counts, resolution rates, handle times, and quality scores for every agent in real-time." },
      { problem: "Manual Shift Scheduling", solution: "Automated roster generation based on call volume forecasts ensures you're never over or under-staffed." },
      { problem: "Missed Follow-ups", solution: "Customer pipeline with automated callback reminders ensures no open ticket or promise-to-call is ever forgotten." },
    ],
    processSteps: [
      { step: "01", title: "Inbound / Outbound", desc: "Every call is logged automatically with timestamp, duration, and outcome." },
      { step: "02", title: "Live Monitoring", desc: "Supervisors watch agent dashboards in real-time and can intervene instantly." },
      { step: "03", title: "QA Scoring", desc: "Quality assurance scorecards are filled post-call and tied to each agent's performance record." },
      { step: "04", title: "Reporting & Payroll", desc: "Attendance, hours, and performance data flow directly into payroll at month-end." },
    ],
    frameworkSteps: [
      { title: "Audit & Discover", desc: "We analyze your call volumes, team structure, and current tracking gaps to design the right setup." },
      { title: "Bespoke Config", desc: "KPI thresholds, shift patterns, QA scorecards, and pipeline stages are tailored to your operation." },
      { title: "Rapid Deploy", desc: "Agents and supervisors are live and logging within days — with zero disruption to operations." },
      { title: "Continuous Scale", desc: "Add new teams, campaigns, and reporting layers as your call center grows." },
    ],
    stats: [
      { val: "35%", label: "Agent Productivity Gain" },
      { val: "100%", label: "Call Visibility" },
      { val: "50%", label: "Less Admin Work" },
      { val: "24/7", label: "Live Monitoring" },
    ],
  },

  {
    icon: Factory,
    name: "Manufacturing",
    slug: "manufacturing",
    desc: "Workforce management, production tracking & compliance",
    heroDesc: "Manage your factory workforce, track production metrics, and ensure compliance with labor laws — all from one platform.",
    image: "/src/assets/industry-manufacturing.jpg",
    color: "text-accent",
    features: [
      "Workforce Scheduling",
      "Production Tracking",
      "Safety Compliance",
      "Payroll & Overtime",
      "Equipment Maintenance Logs",
      "Vendor Management",
    ],
    benefits: [
      "Reduce labor compliance risks by 90%",
      "Automate overtime calculations and payroll",
      "Track production output per shift in real-time",
    ],
    overviewTitle: "Factory-Floor Intelligence, Management-Suite Clarity",
    overviewDesc:
      "Manufacturing demands precision at every level — from the production floor to the HR office. ProcessIQ connects your workforce management, production tracking, and compliance reporting into a single command center that keeps your factory running at peak efficiency.",
    painPoints: [
      { problem: "Overtime Calculation Errors", solution: "Automated overtime tracking tied to biometric attendance eliminates manual errors and ensures every worker is paid correctly." },
      { problem: "Production Tracking Gaps", solution: "Shift-by-shift production output is logged and compared against targets — giving managers instant visibility into underperformance." },
      { problem: "Compliance Documentation", solution: "Built-in compliance checklists, safety logs, and automated regulatory reports keep you audit-ready at all times." },
    ],
    processSteps: [
      { step: "01", title: "Shift Assignment", desc: "Workers are assigned to shifts based on skills, machine types, and availability." },
      { step: "02", title: "Production Logging", desc: "Output is recorded per shift, per line, and compared against daily targets in real-time." },
      { step: "03", title: "Overtime & Compliance", desc: "Overtime hours are calculated automatically and flagged for supervisor approval before payroll." },
      { step: "04", title: "Payroll & Reporting", desc: "End-of-month payroll and compliance reports are generated in one click — ready for audit." },
    ],
    frameworkSteps: [
      { title: "Audit & Discover", desc: "We map your factory floor layout, shift patterns, machine types, and compliance requirements." },
      { title: "Bespoke Config", desc: "Shift structures, production line categories, overtime rules, and compliance checklists are configured precisely." },
      { title: "Rapid Deploy", desc: "Floor supervisors and HR are trained and operational within one week of deployment." },
      { title: "Continuous Scale", desc: "Add new production lines, facilities, and workforce segments without reconfiguring the system." },
    ],
    stats: [
      { val: "90%", label: "Compliance Risk Reduced" },
      { val: "60+", label: "Hours Saved Monthly" },
      { val: "35%", label: "Output Visibility Gain" },
      { val: "100%", label: "Payroll Accuracy" },
    ],
  },

  {
    icon: Pill,
    name: "Pharma & Healthcare",
    slug: "pharma-healthcare",
    desc: "Sales rep tracking, doctor visits & order management",
    heroDesc: "Track field sales reps, manage doctor visit schedules, and streamline order management for pharmaceutical and healthcare companies.",
    image: "/src/assets/industry-pharma.jpg",
    color: "text-secondary",
    features: [
      "Medical Rep Tracking",
      "Doctor Visit Scheduling",
      "Order & Sample Management",
      "Territory Mapping",
      "Expense Claims",
      "Compliance Reporting",
    ],
    benefits: [
      "Increase field force efficiency by 50%",
      "Automate visit reports and expense claims",
      "Real-time visibility into rep activities",
    ],
    overviewTitle: "Field Force Excellence for Pharma Leaders",
    overviewDesc:
      "In pharma, your field force is your most valuable asset — and your biggest management challenge. ProcessIQ gives headquarters complete real-time visibility into rep activity, doctor visits, sample distribution, and expense claims, while freeing reps from paperwork so they can focus on building relationships.",
    painPoints: [
      { problem: "Zero Field Visibility", solution: "GPS-tracked visit logs give managers live visibility into where every rep is, who they visited, and what was discussed." },
      { problem: "Manual Expense Claims", solution: "Digital expense submission with receipt uploads eliminates paper-based claim processing and speeds up reimbursements." },
      { problem: "Doctor Visit Gaps", solution: "Territory-based scheduling ensures no doctor is missed — the system flags doctors who haven't been visited within their frequency window." },
    ],
    processSteps: [
      { step: "01", title: "Territory Planning", desc: "Reps are assigned doctors and clinics based on territory maps and call frequency requirements." },
      { step: "02", title: "Visit Execution", desc: "Each visit is logged in-app with notes, samples distributed, and next steps recorded." },
      { step: "03", title: "Order & Sample Tracking", desc: "Orders placed and samples given are tracked against inventory in real-time." },
      { step: "04", title: "Reporting & Claims", desc: "Daily visit reports and expense claims are auto-generated and submitted digitally." },
    ],
    frameworkSteps: [
      { title: "Audit & Discover", desc: "We analyze your territory structure, product lines, doctor database, and current reporting gaps." },
      { title: "Bespoke Config", desc: "Call frequency rules, territory zones, product categories, and expense limits are configured per your policy." },
      { title: "Rapid Deploy", desc: "Reps are onboarded to the mobile app and logging visits within 3 days of launch." },
      { title: "Continuous Scale", desc: "Expand to new territories, add products, and onboard new reps without any reconfiguration." },
    ],
    stats: [
      { val: "50%", label: "Field Efficiency Gain" },
      { val: "100%", label: "Visit Accountability" },
      { val: "3x", label: "Faster Expense Claims" },
      { val: "24/7", label: "HQ Visibility" },
    ],
  },

  {
    icon: GraduationCap,
    name: "Education",
    slug: "education",
    desc: "Student enrollment, fee tracking & staff HR",
    heroDesc: "Manage student enrollment, automate fee collection, and handle staff HR for schools, colleges, and training institutes.",
    image: "/src/assets/industry-education.jpg",
    color: "text-accent",
    features: [
      "Student Enrollment CRM",
      "Fee Management & Tracking",
      "Staff HR & Payroll",
      "Attendance Management",
      "Parent Communication",
      "Academic Reporting",
    ],
    benefits: [
      "Reduce fee collection time by 70%",
      "Automate staff attendance and payroll",
      "Centralize student and parent communication",
    ],
    overviewTitle: "The Academic Institution's Command Center",
    overviewDesc:
      "Educational institutions run on a complex mix of student management, staff HR, fee collection, and parent communication — all simultaneously. ProcessIQ brings every one of these streams into a single platform, reducing administrative burden and letting educators focus on education.",
    painPoints: [
      { problem: "Manual Fee Collection", solution: "Automated fee invoicing, payment reminders, and defaulter reports eliminate the need for manual fee follow-ups." },
      { problem: "Staff Payroll Complexity", solution: "Multi-tier payroll with deductions, advances, and allowances is processed automatically at month-end." },
      { problem: "Scattered Parent Communication", solution: "A centralized messaging portal sends fee receipts, attendance alerts, and academic updates to parents instantly." },
    ],
    processSteps: [
      { step: "01", title: "Enrollment", desc: "New students are registered with all documents, fee plans, and class assignments in one form." },
      { step: "02", title: "Fee Management", desc: "Invoices are auto-generated monthly and parents receive WhatsApp/SMS payment reminders." },
      { step: "03", title: "Attendance & Academics", desc: "Daily attendance is marked digitally and academic performance is tracked per term." },
      { step: "04", title: "Staff Payroll", desc: "Teacher and admin payroll is processed with deductions and advances calculated automatically." },
    ],
    frameworkSteps: [
      { title: "Audit & Discover", desc: "We map your grade structure, fee plans, staff categories, and current administrative processes." },
      { title: "Bespoke Config", desc: "Fee tiers, class structures, payroll grades, and academic calendars are configured for your institution." },
      { title: "Rapid Deploy", desc: "Admin staff are trained and the system is live before the next academic term begins." },
      { title: "Continuous Scale", desc: "Add campuses, grade levels, and new academic programs as your institution grows." },
    ],
    stats: [
      { val: "70%", label: "Faster Fee Collection" },
      { val: "100%", label: "Attendance Accuracy" },
      { val: "60%", label: "Less Admin Work" },
      { val: "24/7", label: "Parent Portal Access" },
    ],
  },

  {
    icon: ShoppingBag,
    name: "Retail & E-Commerce",
    slug: "retail-ecommerce",
    desc: "Customer segmentation, loyalty programs & POS integration",
    heroDesc: "Segment customers, run loyalty programs, and integrate with your POS system for a unified retail management experience.",
    image: "/src/assets/industry-retail.jpg",
    color: "text-secondary",
    features: [
      "Customer Segmentation",
      "Loyalty & Rewards Programs",
      "POS Integration",
      "Inventory Alerts",
      "Sales Analytics",
      "Multi-Store Management",
    ],
    benefits: [
      "Increase repeat purchases by 45%",
      "Unified view of online and offline sales",
      "Automate inventory reorder alerts",
    ],
    overviewTitle: "Unified Commerce Intelligence for Modern Retail",
    overviewDesc:
      "Today's retail businesses operate across physical stores, online platforms, and WhatsApp simultaneously. ProcessIQ unifies your customer data, inventory, and sales analytics into one platform — so you always know who your best customers are, what's selling, and when to reorder.",
    painPoints: [
      { problem: "Fragmented Customer Data", solution: "Online and in-store purchases are unified into a single customer profile — giving you a complete view of buying behavior." },
      { problem: "Inventory Stockouts", solution: "Automated low-stock alerts and reorder triggers ensure shelves are never empty at peak demand times." },
      { problem: "Low Repeat Purchases", solution: "Personalized loyalty programs and targeted promotions based on purchase history bring customers back consistently." },
    ],
    processSteps: [
      { step: "01", title: "Customer Capture", desc: "Every sale — online or in-store — builds a unified customer profile automatically." },
      { step: "02", title: "Segmentation", desc: "Customers are segmented by purchase frequency, value, and product preference." },
      { step: "03", title: "Loyalty & Promotions", desc: "Targeted offers and loyalty points are sent via WhatsApp based on segment behavior." },
      { step: "04", title: "Inventory & Reorder", desc: "Sales data drives automatic reorder alerts before stock runs out." },
    ],
    frameworkSteps: [
      { title: "Audit & Discover", desc: "We assess your current POS system, product catalog, customer database, and sales channels." },
      { title: "Bespoke Config", desc: "Loyalty tiers, inventory thresholds, store branches, and customer segments are configured for your model." },
      { title: "Rapid Deploy", desc: "POS integration and staff training are completed within one week — no sales disruption." },
      { title: "Continuous Scale", desc: "Open new stores, add product lines, and expand online channels — the system grows with you." },
    ],
    stats: [
      { val: "45%", label: "Higher Repeat Purchases" },
      { val: "100%", label: "Inventory Visibility" },
      { val: "3x", label: "Customer Retention" },
      { val: "24/7", label: "Sales Analytics" },
    ],
  },

  {
    icon: Truck,
    name: "Logistics & Distribution",
    slug: "logistics-distribution",
    desc: "Fleet management, delivery tracking & vendor CRM",
    heroDesc: "Manage your fleet, track deliveries in real-time, and maintain vendor relationships with integrated logistics solutions.",
    image: "/src/assets/industry-logistics.jpg",
    color: "text-accent",
    features: [
      "Fleet Management",
      "Delivery Tracking",
      "Vendor CRM",
      "Driver HR & Payroll",
      "Route Optimization",
      "Warehouse Management",
    ],
    benefits: [
      "Reduce delivery times by 30%",
      "Automate driver payroll and compliance",
      "Real-time fleet visibility and tracking",
    ],
    overviewTitle: "End-to-End Logistics Control from Warehouse to Doorstep",
    overviewDesc:
      "Logistics is a race against time — and without real-time visibility, delays and disputes are inevitable. ProcessIQ gives you complete control over your fleet, drivers, routes, and vendor relationships, while automating the HR and payroll complexity that comes with a large mobile workforce.",
    painPoints: [
      { problem: "Zero Delivery Visibility", solution: "Real-time GPS tracking of every vehicle gives dispatchers and clients live delivery status updates." },
      { problem: "Driver Payroll Complexity", solution: "Trip-based pay calculations, overtime, and allowances are computed automatically from trip logs." },
      { problem: "Vendor Relationship Gaps", solution: "A built-in vendor CRM tracks every supplier, contract, payment, and delivery SLA in one place." },
    ],
    processSteps: [
      { step: "01", title: "Order Assignment", desc: "Delivery orders are assigned to drivers based on route, vehicle type, and availability." },
      { step: "02", title: "Live Tracking", desc: "Every vehicle is tracked in real-time — dispatchers can monitor the entire fleet on one screen." },
      { step: "03", title: "Delivery Confirmation", desc: "Drivers confirm delivery in-app with proof-of-delivery photos and recipient signatures." },
      { step: "04", title: "Payroll & Reporting", desc: "Trip counts, fuel expenses, and hours are auto-calculated into monthly driver payroll." },
    ],
    frameworkSteps: [
      { title: "Audit & Discover", desc: "We analyze your fleet size, route structure, driver categories, and vendor relationships." },
      { title: "Bespoke Config", desc: "Vehicle types, route zones, trip-pay structures, and vendor tiers are configured for your operation." },
      { title: "Rapid Deploy", desc: "Drivers are onboarded to the app and dispatchers are live within one week." },
      { title: "Continuous Scale", desc: "Add new routes, vehicles, and warehouses as your distribution network expands." },
    ],
    stats: [
      { val: "30%", label: "Faster Deliveries" },
      { val: "100%", label: "Fleet Visibility" },
      { val: "50%", label: "Less Payroll Errors" },
      { val: "24/7", label: "Live Tracking" },
    ],
  },
];