"use client";

import { useEffect, useState } from "react";

import {
  ExternalLink,
  Calendar,
  Clock,
  Code2,
  ArrowRight,
  Sparkles,
  CheckCircle,
} from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Home/Navbar";
import Footer from "@/components/Home/Footer";
// import ContactSection from "@/components/Home/ContactSection";
import axios from "axios";

const Projects = () => {
  const [activeProject, setActiveProject] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const gradientColors = [
    "from-blue-500 to-purple-600",
    "from-green-500 to-teal-600",
    "from-orange-500 to-red-600",
    "from-purple-500 to-pink-600",
    "from-indigo-500 to-blue-600",
    "from-rose-500 to-pink-600",
  ];

  useEffect(() => {
    const fetchAllProjectsData = async () => {
      try {
        setLoading(true);
        const projectData = await axios.get("/api/v1/client/all-projects");
        if (projectData.data) {
          const projectsWithGradients = projectData.data.map(
            (project, index) => ({
              ...project,
              gradient: gradientColors[index % gradientColors.length],
            })
          );
          setProjects(projectsWithGradients || []);
        }
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllProjectsData();
  }, []);

  // Loading state
  if (loading) {
    return (
      <div className="max-w-3xl mx-auto p-4 mt-10">
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
            All Projects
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
            All Projects
          </h2>
        </div>
        <div className="text-center py-8">
          <p className="text-gray-600 mb-4">
            Failed to load projects. Please try again.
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
    <div>
      <Navbar />
      <div className="max-w-3xl mx-auto p-4 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-100 to-amber-100 text-amber-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Portfolio Showcase
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent mb-2 py-2">
              All Projects
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              A comprehensive collection of my work, from experimental
              prototypes to production-ready applications.
            </p>
          </div>
        </div>

        <div className={"grid grid-cols-1 md:grid-cols-2 gap-6"}>
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              project={project}
              index={index}
              isActive={activeProject === project.id}
              onHover={setActiveProject}
            />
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

function ProjectCard({ project, index, isActive, onHover }) {
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMouseX(e.clientX - rect.left);
    setMouseY(e.clientY - rect.top);
  };

  const maskImage = `radial-gradient(50px at ${mouseX}px ${mouseY}px, white, transparent)`;

  return (
    <div
      className="relative group"
      onMouseEnter={() => onHover(project.id)}
      onMouseLeave={() => onHover(null)}
      onMouseMove={handleMouseMove}
    >
      {/* Background Glow */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${project.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
      />

      {/* Main card */}
      <div className="group relative bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 h-full flex flex-col ">
        {/* Hover Mask */}
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{ maskImage, WebkitMaskImage: maskImage }}
        >
          <div
            className={`absolute inset-0 bg-gradient-to-br ${project.gradient} rounded-2xl`}
          />
        </div>

        {/* Header Section */}
        <div className="flex items-start justify-between mb-6 z-10">
          <div className="flex items-center gap-3">
            <div>
              <h3 className="text-xl font-bold text-gray-900 group-hover:text-gray-800 transition-colors">
                {project.projectName}
              </h3>
              <div className="flex items-center gap-3 mt-3">
                <span
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                    project.status === "Completed"
                      ? "bg-green-100 text-green-800"
                      : project.status === "In Progress"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  <div
                    className={`w-1.5 h-1.5 rounded-full ${
                      project.status === "Completed"
                        ? "bg-green-500"
                        : project.status === "In Progress"
                        ? "bg-blue-500"
                        : "bg-gray-500"
                    }`}
                  />
                  {project.status}
                </span>

                <span className="inline-flex items-center gap-1 text-xs text-gray-500">
                  <Clock className="w-3 h-3" />
                  {project.duration}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-600 leading-relaxed mb-6 text-sm flex-grow z-10">
          {project.cardDescription}
        </p>

        {/* Tech Stack */}
        <div className="mb-6 z-10">
          <div className="flex items-center gap-2 mb-3">
            <Code2 className="w-4 h-4 text-gray-400" />
            <span className="text-sm font-medium text-gray-700">
              Tech Stack
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {project.techStack.slice(0, 4).map((tech, idx) => (
              <span
                key={idx}
                className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-medium"
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > 4 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-500 rounded-md text-xs">
                +{project.techStack.length - 4}
              </span>
            )}
          </div>
        </div>

        {/* Project Metrics */}
        <div className="mt-auto pt-6 border-t border-gray-100 z-10">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="text-sm font-semibold text-gray-900 capitalize">
                {project.complexity}
              </div>
              <div className="text-xs text-gray-500 mt-1">Complexity</div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex items-center justify-center gap-1 text-sm font-semibold text-gray-900">
                <Calendar className="w-3 h-3" />
                {new Date().getFullYear()}
              </div>
              <div className="text-xs text-gray-500 mt-1">Completed</div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 mt-6 z-10">
          <Link
            href={`/details/${project.slug}`}
            className="flex-1 bg-gray-900 text-white py-2 px-3 rounded-md text-xs font-semibold text-center hover:bg-gray-800 transition-all duration-300 flex items-center justify-center gap-1 group/details"
          >
            Full Details
            <ArrowRight className="w-3 h-3 group-hover/details:translate-x-0.5 transition-transform" />
          </Link>
          <Link
            href={project.liveUrl}
            className="flex-1 border border-gray-300 text-gray-700 py-2 px-3 rounded-md text-xs font-semibold text-center hover:bg-gray-50 transition-all duration-300 flex items-center justify-center gap-1 group/live"
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
          >
            <ExternalLink className="w-3 h-3 group-hover/live:scale-110 transition-transform" />
            Live Demo
          </Link>
        </div>
      </div>
    </div>
  );
}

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
export default Projects;
