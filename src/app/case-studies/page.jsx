"use client";

import Navbar from "@/components/Home/Navbar";
import Footer from "@/components/Home/Footer";
// import ContactSection from "@/components/Home/ContactSection";
import {
  Users,
  TrendingUp,
  ArrowRight,
  Clock,
  Lightbulb,
  CheckCircle,
  Code2,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import axios from "axios";

const caseStudies = [
  {
    id: 1,
    title: "Revamping E-Commerce Platform Performance",
    description:
      "How we transformed a slow, outdated e-commerce platform into a blazing-fast modern solution that increased conversions by 40%.",
    challenge:
      "The platform suffered from 8+ second load times, high bounce rates, and poor mobile experience leading to significant revenue loss.",
    solution:
      "Implemented Next.js with ISR, optimized images with WebP, introduced CDN, and rebuilt the UI with React and Tailwind CSS.",
    results: [
      { metric: "40%", label: "Increase in conversion rate" },
      { metric: "2.1s", label: "Faster load time" },
      { metric: "65%", label: "Reduced bounce rate" },
    ],
    duration: "3 months",
    teamSize: "4 people",
    techStack: ["Next.js", "React", "Tailwind CSS", "Supabase", "Stripe"],
    category: "E-Commerce",
    imageUrl: "/img1.jpg",
    gradient: "from-blue-500 to-purple-600",
    featured: true,
  },
  {
    id: 2,
    title: "Building Scalable Analytics Dashboard",
    description:
      "Creating a real-time analytics platform that processes millions of data points daily with intuitive visualizations.",
    challenge:
      "Existing solution couldn't handle data volume, had poor UX, and lacked real-time capabilities for decision-making.",
    solution:
      "Built with React, D3.js, WebSocket connections, and a microservices architecture with Redis caching.",
    results: [
      { metric: "10M+", label: "Data points processed daily" },
      { metric: "Real-time", label: "Data updates" },
      { metric: "85%", label: "User satisfaction" },
    ],
    duration: "5 months",
    teamSize: "6 people",
    techStack: ["React", "D3.js", "Node.js", "Redis", "PostgreSQL"],
    category: "Analytics",
    imageUrl: "/img2.png",
    gradient: "from-green-500 to-teal-600",
    featured: true,
  },
  {
    id: 3,
    title: "Mobile Fitness App Development",
    description:
      "Developing a cross-platform fitness application with personalized workout plans and progress tracking.",
    challenge:
      "Users needed a seamless experience across devices with offline functionality and personalized content.",
    solution:
      "Built with React Native, Firebase for backend, and integrated with health APIs for comprehensive tracking.",
    results: [
      { metric: "50K+", label: "Active users" },
      { metric: "4.8★", label: "App Store rating" },
      { metric: "30%", label: "User retention increase" },
    ],
    duration: "4 months",
    teamSize: "3 people",
    techStack: ["React Native", "Firebase", "Redux", "Health APIs"],
    category: "Mobile",
    imageUrl: "/img3.png",
    gradient: "from-orange-500 to-red-600",
    featured: false,
  },
  {
    id: 4,
    title: "Enterprise Inventory Management System",
    description:
      "Modernizing legacy inventory system with real-time tracking, predictive analytics, and automated reporting.",
    challenge:
      "Outdated system caused inventory discrepancies, manual work hours, and lacked integration capabilities.",
    solution:
      "Developed a cloud-native solution with real-time sync, ML-powered predictions, and comprehensive API ecosystem.",
    results: [
      { metric: "99.8%", label: "Inventory accuracy" },
      { metric: "20h/week", label: "Time saved" },
      { metric: "50%", label: "Error reduction" },
    ],
    duration: "6 months",
    teamSize: "8 people",
    techStack: ["Vue.js", "Express", "PostgreSQL", "Docker", "AWS"],
    category: "Enterprise",
    imageUrl: "/img2.png",
    gradient: "from-purple-500 to-pink-600",
    featured: false,
  },
  {
    id: 5,
    title: "AI-Powered Content Generation Platform",
    description:
      "Creating an intelligent content creation tool that helps marketers generate high-quality content efficiently.",
    challenge:
      "Content teams struggled with writer's block, consistency, and scaling content production.",
    solution:
      "Integrated OpenAI GPT models with custom training, built intuitive UI, and implemented collaborative features.",
    results: [
      { metric: "5x", label: "Content output" },
      { metric: "70%", label: "Time reduction" },
      { metric: "4.5/5", label: "Content quality score" },
    ],
    duration: "3 months",
    teamSize: "5 people",
    techStack: ["React", "FastAPI", "OpenAI", "PostgreSQL", "Docker"],
    category: "AI/ML",
    imageUrl: "/img1.jpg",
    gradient: "from-indigo-500 to-blue-600",
    featured: true,
  },
  {
    id: 6,
    title: "Healthcare Patient Portal Modernization",
    description:
      "Redesigning and rebuilding a patient portal for better user experience and telemedicine capabilities.",
    challenge:
      "Existing portal had poor UX, lacked mobile support, and couldn't support telemedicine features.",
    solution:
      "Created responsive design, implemented secure video calls, and integrated with existing healthcare systems.",
    results: [
      { metric: "60%", label: "Portal adoption increase" },
      { metric: "45%", label: "Call center reduction" },
      { metric: "95%", label: "Patient satisfaction" },
    ],
    duration: "4 months",
    teamSize: "7 people",
    techStack: ["React", "WebRTC", "Node.js", "MongoDB", "Redis"],
    category: "Healthcare",
    imageUrl: "/img3.png",
    gradient: "from-emerald-500 to-green-600",
    featured: false,
  },
];

const CaseStudiesPage = () => {
  const [caseStudies, setCaseStudies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCaseStudies = async () => {
      try {
        setLoading(true);
        const caseStudiesData = await axios.get(
          "/api/v1/client/all-case-studies"
        );
        const data = caseStudiesData.data;
        console.log(data);

        setCaseStudies(data || []);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };
    fetchCaseStudies();
  }, []);

  // Loading state
  if (loading) {
    return (
      <div className="max-w-3xl mx-auto p-4 mt-10">
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
            Case Studies
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[...Array(4)].map((_, index) => (
            <ProjectCardSkeleton key={index} />
          ))}
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="max-w-3xl mx-auto p-4 mt-10">
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
            Case Studies
          </h2>
        </div>
        <div className="text-center py-8">
          <p className="text-gray-600 mb-4">
            Failed to load case studies. Please try again later.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="bg-gray-900 text-white px-4 py-2 rounded-lg font-medium hover:bg-gray-800 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 p-4 mt-20">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Lightbulb className="w-4 h-4" />
            Case Studies
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent mb-4">
            From Concept to Impact
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Detailed explorations of how I solve complex problems, deliver
            measurable results, and create value through technology and design.
          </p>

          {/* Stats */}
          {/* <div className="flex flex-wrap justify-center gap-8 mt-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">
                  {caseStudies.length}
                </div>
                <div className="text-gray-500 text-sm">Case Studies</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">
                  {caseStudies.reduce(
                    (acc, study) => acc + parseInt(study.duration),
                    0
                  )}
                  +
                </div>
                <div className="text-gray-500 text-sm">Months of Work</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">
                  {caseStudies.reduce(
                    (acc, study) =>
                      acc + parseInt(study.teamSize.split(" ")[0]),
                    0
                  )}
                  +
                </div>
                <div className="text-gray-500 text-sm">Team Members</div>
              </div>
            </div> */}
        </div>
      </div>

      {/* All Case Studies */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {caseStudies.map((study, index) => (
            <CaseStudyCard key={index} study={study} />
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <div className="bg-gray-50 rounded-2xl p-8 text-center">
          <CheckCircle className="w-12 h-12 mx-auto mb-4 text-green-400" />
          <h3 className="text-2xl font-bold mb-2">
            Ready to Start Your Project?
          </h3>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Let's work together to create something amazing. Get in touch to
            discuss your project needs.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300"
          >
            Start a Project
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* <ContactSection /> */}
      <Footer />
    </div>
  );
};

const CaseStudyCard = ({ study }) => {
  return (
    <div className="group bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden h-full flex flex-col">
      <Link href={`/case-study/${study.slug}`}>
        {/* Content Section */}
        <div className="p-6 flex flex-col flex-grow">
          {/* Title & Description */}
          <div className="mb-4">
            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-gray-700 transition-colors line-clamp-2">
              {study.title}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">
              {study.description}
            </p>
          </div>

          {/* Challenge Preview */}
          {/* <div className="mb-4">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-red-500" />
              <span className="text-sm font-semibold text-gray-900">
                Challenge
              </span>
            </div>
            <p className="text-gray-600 text-xs leading-relaxed line-clamp-2">
              {study.challenge}
            </p>
          </div> */}

          {/* Results Preview */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <span className="text-sm font-semibold text-gray-900">
                Key Results
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(study.stats || []).slice(0, 3).map((result, index) => (
                <div key={index} className="text-center">
                  <div className="text-sm font-bold text-gray-900">
                    {result.metric}
                  </div>
                  <div className="text-xs text-gray-500 line-clamp-2">
                    {result.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack & Meta */}
          <div className="mt-auto space-y-4">
            {/* Tech Stack */}
            <div className="flex flex-wrap gap-1">
              {(study.techStack || []).slice(0, 3).map((tech, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-medium"
                >
                  {tech}
                </span>
              ))}
              {study.techStack.length > 3 && (
                <span className="px-2 py-1 bg-gray-100 text-gray-500 rounded-md text-xs">
                  +{study.techStack.length - 3}
                </span>
              )}
            </div>

            {/* Meta Information */}
            <div className="flex items-center justify-between text-xs text-gray-500 border-t border-gray-100 pt-3">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>{study.duration}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  <span>{study.teamSize}</span>
                </div>
              </div>

              <div className="flex items-center gap-1 text-gray-400 group-hover:text-gray-600 transition-colors duration-300 font-medium">
                Read Case Study
                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

// Loading skeleton component
function ProjectCardSkeleton() {
  return (
    <div className="group relative bg-white rounded-2xl p-6 border border-gray-200 shadow-sm h-full flex flex-col animate-pulse">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-3">
          <div>
            <div className="h-6 bg-gray-200 rounded w-32 mb-2"></div>
            <div className="flex items-center gap-3 mt-3">
              <div className="h-5 bg-gray-200 rounded-full w-20"></div>
              <div className="h-5 bg-gray-200 rounded w-16"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="space-y-2 mb-6 flex-grow">
        <div className="h-4 bg-gray-200 rounded"></div>
        <div className="h-4 bg-gray-200 rounded w-5/6"></div>
      </div>

      {/* Tech Stack */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <Code2 className="w-4 h-4 text-gray-300" />
          <div className="h-4 bg-gray-200 rounded w-16"></div>
        </div>
        <div className="flex flex-wrap gap-2">
          {[...Array(3)].map((_, idx) => (
            <div key={idx} className="h-6 bg-gray-200 rounded w-12"></div>
          ))}
        </div>
      </div>

      {/* Project Metrics */}
      <div className="mt-auto pt-6 border-t border-gray-100">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-gray-100 rounded-lg">
            <div className="h-4 bg-gray-200 rounded w-12 mx-auto mb-1"></div>
            <div className="h-3 bg-gray-200 rounded w-16 mx-auto"></div>
          </div>
          <div className="text-center p-3 bg-gray-100 rounded-lg">
            <div className="h-4 bg-gray-200 rounded w-12 mx-auto mb-1"></div>
            <div className="h-3 bg-gray-200 rounded w-16 mx-auto"></div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2 mt-6">
        <div className="flex-1 h-9 bg-gray-200 rounded-md"></div>
        <div className="flex-1 h-9 bg-gray-200 rounded-md"></div>
      </div>
    </div>
  );
}
export default CaseStudiesPage;
