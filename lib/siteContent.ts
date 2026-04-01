export const siteContent = {
  metadata: {
    title: "Uzhaippali",
    description: "Maid booking platform connecting clients with domestic helpers for cleaning, cooking, and household services in Tamil Nadu, India",
  },
  
  hero: {
    tagline: "Professional Domestic Help, On Demand",
    headline: "Your Trusted Partner for Quality Household Services",
    subheadline: "Connect with verified domestic helpers for cleaning, cooking, laundry, and elderly care across Tamil Nadu",
    ctaPrimary: "Book a Helper Now",
    ctaSecondary: "Learn More",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200&h=800&fit=crop",
  },
  
  services: {
    sectionTitle: "Our Services",
    sectionSubtitle: "Comprehensive household solutions tailored to your needs",
    items: [
      {
        title: "House Cleaning",
        description: "Professional deep cleaning and regular maintenance services to keep your home spotless. From dusting to mopping, our trained helpers ensure every corner shines.",
        icon: "sparkles",
      },
      {
        title: "Cooking Services",
        description: "Skilled cooks who prepare delicious home-cooked meals tailored to your dietary preferences and family traditions. Enjoy fresh, authentic cuisine daily.",
        icon: "chef",
      },
      {
        title: "Laundry & Ironing",
        description: "Complete laundry solutions including washing, drying, ironing, and folding. We handle your garments with care to keep them looking fresh and pristine.",
        icon: "shirt",
      },
      {
        title: "Elderly Care",
        description: "Compassionate companions for seniors who need assistance with daily activities, medication reminders, and friendly companionship in the comfort of their homes.",
        icon: "heart",
      },
    ],
  },
  
  about: {
    sectionTitle: "About Uzhaippali",
    headline: "Bringing Trust and Quality to Household Services",
    description: "Uzhaippali is Tamil Nadu's premier platform for connecting families with reliable, verified domestic helpers. We understand that inviting someone into your home requires trust, which is why we meticulously vet every helper on our platform.",
    stats: [
      {
        number: "5000+",
        label: "Happy Families Served",
      },
      {
        number: "500+",
        label: "Verified Helpers",
      },
      {
        number: "98%",
        label: "Satisfaction Rate",
      },
      {
        number: "3+",
        label: "Years of Experience",
      },
    ],
    features: [
      "Background-verified helpers with proper documentation",
      "Flexible scheduling for one-time or recurring services",
      "Transparent pricing with no hidden charges",
      "24/7 customer support for your peace of mind",
      "Insurance coverage for all service bookings",
      "Easy online booking and management system",
    ],
    image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&h=600&fit=crop",
  },
  
  process: {
    sectionTitle: "How It Works",
    sectionSubtitle: "Simple steps to get the help you need",
    steps: [
      {
        number: "01",
        title: "Tell Us Your Needs",
        description: "Share your requirements—service type, frequency, preferred timings, and any special instructions. Our platform makes it easy to specify exactly what you need.",
      },
      {
        number: "02",
        title: "Match with Helpers",
        description: "We connect you with verified helpers who match your criteria. Review profiles, ratings, and experience to choose the perfect fit for your household.",
      },
      {
        number: "03",
        title: "Book & Schedule",
        description: "Select your preferred helper and schedule services at your convenience. Our flexible booking system adapts to your lifestyle and changing needs.",
      },
      {
        number: "04",
        title: "Enjoy Quality Service",
        description: "Relax while our professional helpers take care of your household needs. Rate your experience to help us maintain our high standards of service.",
      },
    ],
  },
  
  testimonials: {
    sectionTitle: "What Our Clients Say",
    sectionSubtitle: "Real experiences from families across Tamil Nadu",
    items: [
      {
        quote: "Uzhaippali has been a lifesaver for our busy family. The helper we found through the platform is reliable, trustworthy, and does an excellent job with cleaning and cooking. Highly recommended!",
        author: "Priya Ramakrishnan",
        role: "Software Engineer, Chennai",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
      },
      {
        quote: "As a working professional, I struggled to maintain my home. Uzhaippali connected me with a wonderful helper who keeps my apartment spotless. The booking process was seamless and transparent.",
        author: "Rajesh Kumar",
        role: "Business Analyst, Coimbatore",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
      },
      {
        quote: "We needed someone to care for my elderly mother, and Uzhaippali found us the perfect caregiver. She's patient, kind, and experienced. Our family has complete peace of mind.",
        author: "Lakshmi Sundaram",
        role: "Teacher, Madurai",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
      },
    ],
  },
  
  cta: {
    headline: "Ready to Transform Your Household?",
    subheadline: "Join thousands of satisfied families who trust Uzhaippali for their domestic service needs",
    buttonText: "Book Your First Service",
    buttonSecondary: "Contact Us",
  },
  
  contact: {
    sectionTitle: "Get In Touch",
    sectionSubtitle: "Have questions? We'd love to hear from you",
    email: "jvvinoth2@gmail.com",
    location: "Tamil Nadu, India",
    formFields: {
      name: "Full Name",
      email: "Email Address",
      phone: "Phone Number",
      service: "Service Interested In",
      message: "Tell us about your needs",
      submit: "Send Message",
    },
    serviceOptions: [
      "House Cleaning",
      "Cooking Services",
      "Laundry & Ironing",
      "Elderly Care",
      "Multiple Services",
      "General Inquiry",
    ],
  },
  
  footer: {
    tagline: "Professional household services you can trust",
    location: "Serving Tamil Nadu, India",
    email: "jvvinoth2@gmail.com",
    copyright: "© 2024 Uzhaippali. All rights reserved.",
    links: {
      services: [
        { label: "House Cleaning", href: "#services" },
        { label: "Cooking", href: "#services" },
        { label: "Laundry", href: "#services" },
        { label: "Elderly Care", href: "#services" },
      ],
      company: [
        { label: "About Us", href: "#about" },
        { label: "How It Works", href: "#process" },
        { label: "Testimonials", href: "#testimonials" },
        { label: "Contact", href: "#contact" },
      ],
    },
  },
} as const;
