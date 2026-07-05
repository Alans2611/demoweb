export const siteConfig = {
  name: "SkillBridge Institute",
  tagline: "Professional Training & Digital Marketing Solutions",
  description:
    "Industry-aligned training programs and full-service digital marketing solutions to help professionals and businesses grow with confidence.",
  email: "hello@skillbridgeinstitute.com",
  phone: "+91 98765 43210",
  whatsapp: "+919876543210",
  address: "New Delhi, India",
  founded: "2018",
};

export const stats = [
  { value: "12,000+", label: "Professionals Trained" },
  { value: "92%", label: "Career Success Rate" },
  { value: "15+", label: "Expert-Led Programs" },
  { value: "4.8", label: "Average Rating", suffix: "★" },
];

export const courseCategories = [
  "All Programs",
  "Marketing",
  "Analytics",
  "Finance",
  "Design",
  "Writing",
] as const;

export type CourseCategory = (typeof courseCategories)[number];

export interface Course {
  id: string;
  title: string;
  category: Exclude<CourseCategory, "All Programs">;
  duration: string;
  format: string;
  highlights: string[];
  rating: number;
  reviews: number;
  trending?: boolean;
}

export const courses: Course[] = [
  {
    id: "digital-marketing",
    title: "Digital Marketing Master Program",
    category: "Marketing",
    duration: "5 Months",
    format: "Live Online + Tools",
    highlights: [
      "2-Month Guided Internship",
      "12+ Industry Certifications",
      "Google & Meta Ad Specialization",
      "Portfolio & Placement Support",
    ],
    rating: 4.9,
    reviews: 840,
    trending: true,
  },
  {
    id: "data-analytics",
    title: "Data Analytics Professional Course",
    category: "Analytics",
    duration: "6 Months",
    format: "Live + Capstone Project",
    highlights: [
      "Python, SQL, Tableau & Power BI",
      "18+ Real-World Projects",
      "Career Coaching & Mock Interviews",
      "Industry Mentor Sessions",
    ],
    rating: 4.8,
    reviews: 620,
    trending: true,
  },
  {
    id: "financial-modeling",
    title: "Financial Modeling & Valuation",
    category: "Finance",
    duration: "4 Months",
    format: "Weekend Batches",
    highlights: [
      "Excel, Python & Power BI",
      "10+ Case Studies",
      "Virtual Finance Internship",
      "Investment Banking Prep",
    ],
    rating: 4.7,
    reviews: 510,
    trending: true,
  },
  {
    id: "performance-marketing",
    title: "Performance Marketing Intensive",
    category: "Marketing",
    duration: "4 Months",
    format: "Weekday Online",
    highlights: [
      "Paid Ads & Conversion Optimization",
      "ROAS-Focused Campaign Labs",
      "Meta & Google Ads Certified",
      "Agency-Ready Skill Set",
    ],
    rating: 4.8,
    reviews: 390,
    trending: true,
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design Professional Course",
    category: "Design",
    duration: "5 Months",
    format: "Live + Design Sprints",
    highlights: [
      "Figma, Prototyping & User Research",
      "8 Portfolio-Ready Projects",
      "Design System Fundamentals",
      "Placement Assistance",
    ],
    rating: 4.8,
    reviews: 280,
    trending: true,
  },
  {
    id: "content-writing",
    title: "Content Strategy & Writing Program",
    category: "Writing",
    duration: "3 Months",
    format: "Live + Self-Paced",
    highlights: [
      "SEO, Copywriting & Brand Voice",
      "Technical & Creative Writing",
      "Publishing on Live Platforms",
      "Freelance Career Track",
    ],
    rating: 4.9,
    reviews: 450,
    trending: true,
  },
];

export const services = [
  {
    title: "Search Engine Optimization",
    description:
      "Technical audits, keyword strategy, and content optimization to improve organic visibility and sustainable traffic growth.",
    icon: "search" as const,
  },
  {
    title: "Paid Media Management",
    description:
      "Data-driven campaigns across Google, Meta, and LinkedIn with transparent reporting and continuous A/B testing.",
    icon: "megaphone" as const,
  },
  {
    title: "Social Media Marketing",
    description:
      "Brand storytelling, content calendars, and community management tailored to your audience and business goals.",
    icon: "share" as const,
  },
  {
    title: "Content Marketing",
    description:
      "High-impact blogs, landing pages, email sequences, and video scripts designed to educate, engage, and convert.",
    icon: "pen" as const,
  },
  {
    title: "Web Analytics & CRO",
    description:
      "GA4 setup, funnel analysis, heatmaps, and conversion rate optimization to turn visitors into customers.",
    icon: "chart" as const,
  },
  {
    title: "Brand Strategy & Consulting",
    description:
      "Positioning workshops, competitor analysis, and go-to-market planning for startups and growing enterprises.",
    icon: "lightbulb" as const,
  },
];

export const features = [
  {
    title: "Practitioner-Led Curriculum",
    description:
      "Every program is designed and delivered by professionals actively working in their domain—not just theorists.",
  },
  {
    title: "Live Project Experience",
    description:
      "Work on real briefs, build a portfolio, and graduate with skills you can demonstrate on day one.",
  },
  {
    title: "Career Support Ecosystem",
    description:
      "Resume reviews, mock interviews, internship pathways, and recruiter introductions when you are job-ready.",
  },
  {
    title: "Lifetime Learning Access",
    description:
      "Revisit recorded sessions, updated materials, and community forums long after you complete your program.",
  },
  {
    title: "Flexible Payment Options",
    description:
      "EMI plans and corporate sponsorship pathways so quality education stays accessible.",
  },
  {
    title: "Transparent Outcomes",
    description:
      "Clear program outcomes, honest placement policies, and measurable milestones—no exaggerated promises.",
  },
];

export const steps = [
  {
    step: "01",
    title: "Free Consultation",
    description: "Speak with our advisors to find the right program or service for your goals.",
  },
  {
    step: "02",
    title: "Structured Learning",
    description: "Attend live sessions, complete assignments, and get feedback from expert mentors.",
  },
  {
    step: "03",
    title: "Real-World Practice",
    description: "Apply skills through capstone projects, internships, or live client campaigns.",
  },
  {
    step: "04",
    title: "Launch & Grow",
    description: "Graduate with certifications, a strong portfolio, and ongoing career support.",
  },
];

export const testimonials = [
  {
    name: "Priya Sharma",
    role: "Digital Marketing Specialist",
    company: "Flipkart",
    quote:
      "The program structure was incredibly practical. I went from knowing basics to running live ad campaigns within months. The mentorship quality stood out.",
    rating: 5,
  },
  {
    name: "Rahul Mehta",
    role: "Data Analyst",
    company: "Deloitte",
    quote:
      "Clear curriculum, patient instructors, and projects that actually mirror workplace challenges. I landed my role within two months of completing the course.",
    rating: 5,
  },
  {
    name: "Ananya Reddy",
    role: "Founder",
    company: "Bloom Studio",
    quote:
      "We hired SkillBridge for our digital marketing and saw a 3x increase in qualified leads. Their team is responsive, strategic, and results-focused.",
    rating: 5,
  },
  {
    name: "Vikram Singh",
    role: "Content Strategist",
    company: "Zomato",
    quote:
      "The writing program gave me a structured approach to SEO content and brand voice. The lifetime LMS access has been invaluable for continuous learning.",
    rating: 5,
  },
];

export const clients = [
  "Amazon",
  "Google",
  "Microsoft",
  "HDFC Bank",
  "Swiggy",
  "Infosys",
  "TCS",
  "Adobe",
  "HubSpot",
  "Meta",
];

export const team = [
  {
    name: "Arjun Malhotra",
    role: "Founder & CEO",
    expertise: "Digital Strategy & Growth",
  },
  {
    name: "Sneha Kapoor",
    role: "Head of Training",
    expertise: "Curriculum Design & Pedagogy",
  },
  {
    name: "Karan Joshi",
    role: "Lead Data Instructor",
    expertise: "Analytics & Business Intelligence",
  },
  {
    name: "Meera Iyer",
    role: "Marketing Director",
    expertise: "Performance Marketing & SEO",
  },
  {
    name: "David Fernandes",
    role: "Finance Program Lead",
    expertise: "Financial Modeling & Valuation",
  },
  {
    name: "Lisa Chen",
    role: "Design Lead",
    expertise: "UI/UX & Product Design",
  },
];

export const alumni = [
  { name: "Neha Gupta", role: "SEO Manager", company: "Amazon" },
  { name: "Amit Verma", role: "Growth Analyst", company: "Paytm" },
  { name: "Kavya Nair", role: "UX Designer", company: "Razorpay" },
  { name: "Rohan Das", role: "Financial Analyst", company: "ICICI Bank" },
  { name: "Sana Khan", role: "Content Lead", company: "Nykaa" },
  { name: "Dev Patel", role: "Media Buyer", company: "Mamaearth" },
];

export const faqs = [
  {
    question: "Are your training programs suitable for beginners?",
    answer:
      "Yes. Most programs start with fundamentals and progressively build to advanced topics. Our advisors help you choose the right entry point based on your background.",
  },
  {
    question: "Do you offer placement assistance?",
    answer:
      "We provide career coaching, resume support, mock interviews, and recruiter connections. Specific placement terms vary by program—details are shared transparently during enrollment.",
  },
  {
    question: "Can businesses hire you for digital marketing only?",
    answer:
      "Absolutely. Our agency services are available independently. We work with startups, SMEs, and enterprises on SEO, paid media, content, and full-funnel strategy.",
  },
  {
    question: "What is the class format?",
    answer:
      "Programs combine live interactive sessions, recorded replays, hands-on assignments, and mentor feedback. Weekend and weekday batches are available.",
  },
];

export const navLinks = [
  { label: "Programs", href: "#programs" },
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Success Stories", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export const footerLinks = {
  company: [
    { label: "About Us", href: "#" },
    { label: "Corporate Training", href: "#" },
    { label: "Hire Our Graduates", href: "#" },
    { label: "Careers", href: "#" },
  ],
  programs: [
    { label: "Digital Marketing", href: "#programs" },
    { label: "Data Analytics", href: "#programs" },
    { label: "Financial Modeling", href: "#programs" },
    { label: "UI/UX Design", href: "#programs" },
  ],
  resources: [
    { label: "Blog", href: "#" },
    { label: "Free Resources", href: "#" },
    { label: "EMI Options", href: "#" },
    { label: "FAQs", href: "#faq" },
  ],
};
