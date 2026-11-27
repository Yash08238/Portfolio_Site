import cert1 from '../assets/certificates/cert1.jpg';
import cert2 from '../assets/certificates/cert2.jpg';

import cert3 from '../assets/certificates/cert3.jpg';
import cert4 from '../assets/certificates/cert4.jpg';
import cert5 from '../assets/certificates/cert5.jpg';
import cert6 from '../assets/certificates/cert6.jpg';
import cert7 from '../assets/certificates/cert7.jpg';
import cert8 from '../assets/certificates/cert8.jpg';
import profileImg from '../assets/profile.jpg';


export const portfolioData = {
    hero: {
        firstName: "YASH",
        lastName: "CHAUHAN",
        role: "Full-Stack Developer",
    },
    about: {
        title: {
            line1: "My Professional",
            line2: "Journey"
        },
        description: "I'm a B.Tech Computer Science student at Parul University and a full-stack developer working with React, Next.js, Node.js and PostgreSQL. I have interned as a software engineer, building front-end modules for an ERP system, and I enjoy turning real workflows into clear, usable web apps.",
        profileImage: profileImg,
        stats: [] as { label: string; value: string }[]
    },
    certifications: [
        { title: "Solutions Architecture Job Simulation", issuer: "Forage", year: "2026", link: "#", image: cert1 },
        { title: "Frontend Developer (React)", issuer: "HackerRank", year: "2026", link: "#", image: cert2 },
        { title: "Ideathon 2K23 - 1st Rank", issuer: "Silver Oak University", year: "2023", link: "#", image: cert3 },
        { title: "Node (Basic)", issuer: "HackerRank", year: "2026", link: "#", image: cert4 },
        { title: "Smart Coder (Bronze Certified)", issuer: "Smart Interviews", year: "2025", link: "#", image: cert5 },
        { title: "Internship Completion - Smart Campus Navigation", issuer: "Silver Oak University (IGNITE)", year: "2023", link: "#", image: cert6 },
        { title: "Certificate in Python", issuer: "C-DAC (PACE)", year: "2023", link: "#", image: cert7 },
        { title: "Diploma in Multilingual Computer Programming", issuer: "C-DAC (PACE)", year: "2023", link: "#", image: cert8 }
    ],
    skills: [
        { group: "Languages", items: ["Java", "JavaScript", "Python", "TypeScript"] },
        { group: "Frontend", items: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS"] },
        { group: "Backend & Database", items: ["Node.js", "Express.js", "MongoDB", "PostgreSQL", "Supabase"] },
        { group: "Tools & Concepts", items: ["Git/GitHub", "REST API Design", "DSA", "OOP", "DBMS", "Operating Systems"] }
    ],
    experience: [
        {
            role: "Software Engineer Intern",
            company: "The One Technologies",
            period: "Dec 2023 – Apr 2024",
            points: [
                "Built Inventory, Sales, Bills, Dashboard, Profile and Notification modules for an ERP system in React.js.",
                "Worked with backend teams to integrate APIs, using Git/GitHub for collaboration."
            ]
        },
        {
            role: "Software Engineering Intern",
            company: "Ignite Incubation Center",
            period: "Jun 2023",
            points: [
                "Designed and prototyped a Smart Campus Navigation app (Flutter, Dart, Figma) in a team of 5.",
                "Presented it at Ideathon 2K23, where the team won 1st place."
            ]
        }
    ],
    projects: [
        {
            title: "College ERP",
            description: "Full-stack system for admissions, course enrollment, academic records and fees, with role-based access, attendance tracking and timetable conflict checks.",
            tech: "Java • Spring Boot • React.js • TypeScript • PostgreSQL",
            link: "https://github.com/Yash08238/college-erp"
        },
        {
            title: "Cognify",
            status: "In Progress",
            description: "An AI-powered learning and career platform I'm currently building, with planned features including AI tutoring, quiz generation, flashcards, career roadmaps, resume analysis and progress analytics.",
            tech: "Next.js • TypeScript • Tailwind CSS • Supabase • PostgreSQL",
            link: ""
        },
        {
            title: "StockFlow ERP",
            description: "A modern, full-featured inventory management system with POS, analytics, and user management.",
            tech: "React • Redux • MUI • Chart.js",
            link: "https://stockflow-erp.vercel.app/"
        },
        {
            title: "AI Vocab Builder",
            description: "Interactive English vocabulary learning app generating personalized lists using Google Gemini API.",
            tech: "Python • Streamlit • Gemini API",
            link: "https://github.com/Yash08238/ai-vocabulary-builder"
        }
    ],
    contact: {
        heading: "Let's Create Together",
        description: "I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.",
        email: "yashc1024@gmail.com",
        socials: {
            github: "https://github.com/Yash08238",
            linkedin: "https://www.linkedin.com/in/yash-chauhan0710",
            email: "mailto:yashc1024@gmail.com"
        },
        footerStartYear: "2026",
        footerName: "Yash Chauhan"
    }
}
