import { TeamMember, Service } from './types';

// Mock Data for Team Members
// Using specific IDs from picsum for consistent faces
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "CEO & Founder",
    bio: "Visionary leader with 15 years in software architecture.",
    imageUrl: "https://picsum.photos/id/64/400/400",
  },
  {
    id: 2,
    name: "David Chen",
    role: "CTO",
    bio: "Expert in cloud infrastructure and AI integration.",
    imageUrl: "https://picsum.photos/id/91/400/400",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Lead Designer",
    bio: "Award-winning UX/UI designer passionate about user flow.",
    imageUrl: "https://picsum.photos/id/65/400/400",
  },
  {
    id: 4,
    name: "Michael Chang",
    role: "Senior Developer",
    bio: "Full-stack wizard specializing in React and Node.js.",
    imageUrl: "https://picsum.photos/id/177/400/400",
  },
];

// Mock Data for Services
export const SERVICES: Service[] = [
  {
    id: 1,
    title: "Custom Software Development",
    description: "Tailored solutions built with the latest technologies to meet your unique business needs.",
    icon: "code",
  },
  {
    id: 2,
    title: "Cloud Infrastructure",
    description: "Scalable, secure, and reliable cloud deployment strategies using AWS and Azure.",
    icon: "cloud",
  },
  {
    id: 3,
    title: "AI & Machine Learning",
    description: "Intelligent automation and predictive analytics to drive data-based decision making.",
    icon: "cpu",
  },
];

export const COMPANY_INFO = {
  name: "TechNova Solutions",
  tagline: "Innovating Tomorrow, Today",
  description: "We are a forward-thinking IT consultancy dedicated to transforming businesses through the power of technology.",
  contactEmail: "contact@technova.example.com",
  yearEstablished: 2018
};