"use client";

import { useState, useEffect } from "react";
import {
  Users,
  TrendingUp,
  ArrowRight,
  Clock,
  Code2,
  MoveRight,
} from "lucide-react";
import Link from "next/link";
import axios from "axios";

const CaseStudySection = () => {
  const [caseStudies, setCaseStudies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);


  useEffect(() => {
    const fetchStudyData = async () => {
      try {
        setLoading(true);
        const response = await axios.get("/api/v1/client/case-studies");
        if (response.data && Array.isArray(response.data)) {
          setCaseStudies(response.data);
        } else {
          setCaseStudies([]);
        }
      } catch (error) {
        console.error("Error fetching case study:", error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStudyData();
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
    <div className="">
      {/* Hero Section */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 mt-20">
        {/* Header */}
        <div className="mb-4">
          <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
            Case Studies
          </h2>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 ">
        <div className="max-w-3xl mx-auto px-2 lg:px-5 py-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {caseStudies.map((study, index) => {
              return <CaseStudyCard key={index} study={study} />;
            })}
          </div>
        </div>
      </div>

      {/* View All Link */}
      <div className="text-center mt-8">
        <Link
          href="/case-studies"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium transition-colors duration-300 group"
        >
          View All Case Studies
          <span className="group-hover:translate-x-1 transition-transform duration-300">
            <MoveRight size={"18"} />
          </span>
        </Link>
      </div>
    </div>
  );
};

export default CaseStudySection;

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

const CaseStudyCard = ({ study }) => {
  return (
    <div className="group bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden h-full flex flex-col">
      <Link href={`/case-study/${study.slug}`}>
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
              {study.techStack?.length > 3 && (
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
