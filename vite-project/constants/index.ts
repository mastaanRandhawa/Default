// Brand Configuration
export const BRAND_CONFIG = {
  name: "YourBrand",
  tagline: "Transforming businesses through innovative technology solutions.",
  description:
    "We help companies achieve their digital goals with cutting-edge web development, mobile apps, and cloud solutions.",
  email: "contact@yourbrand.com",
  phone: "+1 (555) 123-4567",
  address: "123 Business Street, Tech City, TC 12345",
} as const;

// Route Configuration
export const ROUTES = {
  home: "/",
  about: "/about",
  services: "/services",
  contact: "/contact",
  blog: "/blog",
  faq: "/faq",
  privacy: "/privacy",
  terms: "/terms",
  login: "/login",
  register: "/register",
} as const;

// Navigation Configuration
export const NAVIGATION = {
  main: [
    { label: "Home", href: ROUTES.home },
    { label: "About", href: ROUTES.about },
    { label: "Services", href: ROUTES.services },
    { label: "Blog", href: ROUTES.blog },
    { label: "Contact", href: ROUTES.contact },
  ],
  footer: [
    {
      title: "Company",
      links: [
        { label: "About Us", href: ROUTES.about },
        { label: "Services", href: ROUTES.services },
        { label: "Blog", href: ROUTES.blog },
        { label: "Contact", href: ROUTES.contact },
      ],
    },
    {
      title: "Support",
      links: [
        { label: "FAQ", href: ROUTES.faq },
        { label: "Help Center", href: ROUTES.contact },
        { label: "Live Chat", href: ROUTES.contact },
        { label: "Phone Support", href: ROUTES.contact },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: ROUTES.privacy },
        { label: "Terms of Service", href: ROUTES.terms },
        { label: "Cookie Policy", href: ROUTES.privacy },
        { label: "GDPR", href: ROUTES.privacy },
      ],
    },
  ],
} as const;

// Social Media Configuration
export const SOCIAL_LINKS = {
  twitter: "https://twitter.com/yourbrand",
  linkedin: "https://linkedin.com/company/yourbrand",
  facebook: "https://facebook.com/yourbrand",
  instagram: "https://instagram.com/yourbrand",
  github: "https://github.com/yourbrand",
} as const;

// Feature Configuration
export const FEATURES = {
  performance: {
    icon: "RocketOutlined",
    title: "Lightning Fast Performance",
    description:
      "Built with modern technologies for optimal speed and efficiency. Our solutions load in under 2 seconds and handle millions of users seamlessly.",
    benefits: [
      "99.9% Uptime Guarantee",
      "CDN Optimization",
      "Database Optimization",
      "Caching Strategies",
    ],
  },
  security: {
    icon: "SafetyOutlined",
    title: "Enterprise-Grade Security",
    description:
      "Your data is protected with industry-leading security measures including encryption, regular audits, and compliance certifications.",
    benefits: [
      "SSL/TLS Encryption",
      "GDPR Compliant",
      "SOC 2 Certified",
      "Regular Security Audits",
    ],
  },
  support: {
    icon: "CustomerServiceOutlined",
    title: "24/7 Expert Support",
    description:
      "Our dedicated team is available around the clock to help you succeed. Get instant support via chat, email, or phone.",
    benefits: [
      "Live Chat Support",
      "Phone Support",
      "Email Support",
      "Knowledge Base",
    ],
  },
  integration: {
    icon: "ThunderboltOutlined",
    title: "Seamless Integration",
    description:
      "Connect with your existing tools and workflows effortlessly. We provide APIs, webhooks, and custom integrations.",
    benefits: [
      "RESTful APIs",
      "Webhook Support",
      "Third-party Integrations",
      "Custom Solutions",
    ],
  },
} as const;

// Testimonials Configuration
export const TESTIMONIALS = [
  {
    name: "Sarah Johnson",
    role: "CTO at TechCorp",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    content: `${BRAND_CONFIG.name} transformed our entire digital infrastructure. The performance improvements and security enhancements have been game-changing for our business.`,
    rating: 5,
    company: "TechCorp",
  },
  {
    name: "Michael Chen",
    role: "Founder at StartupXYZ",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
    content:
      "The team's expertise and attention to detail exceeded our expectations. They delivered our project on time and within budget.",
    rating: 5,
    company: "StartupXYZ",
  },
  {
    name: "Emily Rodriguez",
    role: "Marketing Director at GrowthCo",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
    content:
      "The level of customization and support we received was outstanding. Our conversion rates increased by 40% within the first month.",
    rating: 5,
    company: "GrowthCo",
  },
] as const;

// Theme Configuration
export const THEME = {
  colors: {
    primary: "#1890ff",
    secondary: "#5B5D6B",
    background: "#F3F4F8",
    white: "#FFFFFF",
    dark: "#101223",
    text: {
      primary: "#1F2937",
      secondary: "#6B7280",
      light: "#B3B5BD",
    },
  },
  fonts: {
    primary:
      "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  },
  spacing: {
    xs: "8px",
    sm: "16px",
    md: "24px",
    lg: "32px",
    xl: "48px",
    xxl: "64px",
  },
} as const;
