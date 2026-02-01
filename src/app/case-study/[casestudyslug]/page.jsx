"use client";

import Navbar from "@/components/Home/Navbar";
import Footer from "@/components/Home/Footer";
import ContactSection from "@/components/Home/ContactSection";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Users,
  Target,
  CheckCircle,
  TrendingUp,
  Code2,
  ExternalLink,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";

const CaseStudyDetailsPage = () => {
  const params = useParams();
  const slug = params.casestudyslug;

  const [caseStudyData, setCaseStudyData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // useEffect(() => {
  //   const fetchCaseStudyData = async()=>{
  //     try {
  //       setLoading(true)
  //       const {data: caseStudy, error: caseStudyError} = await supabase
  //       .from('case_studies')
  //       .select('*')
  //       .eq('slug', slug)
  //       .single()

  //       if (caseStudyError){
  //         throw new Error(`Failed to fetch caseStudy`)
  //       }

  //       if(!caseStudy){
  //         throw new Error(`Not Found`)
  //       }

  //       setCaseStudyData(caseStudy);
  //       // console.log(caseStudy);

  //     } catch (err) {
  //       setError(err.message)
  //       console.error(err)
  //     } finally{
  //       setLoading(false)
  //     }
  //   }

  //   if(slug){
  //     fetchCaseStudyData()
  //   }

  // }, [slug, supabase])

  useEffect(() => {
    setLoading(true);

    const response = async () => {
      try {
        const res = await axios.get(
          `/api/v1/client/case-study-details/${slug}`
        );
        setCaseStudyData(res.data.caseStudy);
      } catch (error) {
        console.log(error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    response();
  }, []);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 mt-20">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading case study...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 mt-20">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Not Found</h1>
            <p className="text-gray-600 mb-6">{error}</p>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to case studies
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // If no project data
  if (!caseStudyData) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 mt-20">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading case study...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen mt-9">
      <Navbar />

      {/* Back Navigation */}
      {/* <div className="border-b border-gray-200 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4">
          <Link 
            href="/case-studies" 
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Case Studies
          </Link>
        </div>
      </div> */}

      {/* Hero Section */}
      <div className="bg-white border-b border-gray-200 max-w-3xl mx-auto">
        {/* <div className=""> */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
          <div className="text-center mb-8">
            <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium mb-4">
              {caseStudyData.category}
            </span>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {caseStudyData.title}
            </h1>
            <p className="md:text-xl text-gray-600 leading-relaxed">
              {caseStudyData.description}
            </p>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {caseStudyData.stats.map((result, index) => (
              <div
                key={index}
                className="text-center bg-gray-50 rounded-lg p-4"
              >
                <div className="text-2xl font-bold text-gray-900">
                  {result.metric}
                </div>
                <div className="text-sm text-gray-600 mt-1">{result.label}</div>
              </div>
            ))}
          </div>

          {/* Project Metadata */}
          <div className="flex flex-wrap gap-4 justify-center text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>{caseStudyData.completionYear}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{caseStudyData.duration}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              <span>{caseStudyData.teamSize}</span>
            </div>
            <div className="flex items-center gap-1">
              <Code2 className="w-4 h-4" />
              <span className="capitalize">{caseStudyData.complexity}</span>
            </div>
            <div className="flex items-center gap-1">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span>{caseStudyData.status}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <div className="space-y-12">
          {/* Overview Section */}
          <section>
            <div className="prose prose-lg max-w-none">
              <div
                dangerouslySetInnerHTML={{ __html: caseStudyData.overview }}
                className="prose-headings:text-gray-900 prose-p:text-gray-600 prose-li:text-gray-600 prose-strong:text-gray-900 prose-headings:font-semibold"
              />
            </div>
          </section>

          {/* Challenge Section */}
          <section className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-red-100 rounded-lg">
                <Target className="w-6 h-6 text-red-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">
                The Challenge
              </h2>
            </div>
            <div className="prose prose-lg max-w-none">
              <div
                dangerouslySetInnerHTML={{ __html: caseStudyData.challenges }}
                className="prose-headings:text-gray-900 prose-p:text-gray-600 prose-li:text-gray-600 prose-strong:text-gray-900 prose-headings:font-semibold"
              />
            </div>
          </section>

          {/* Solution Section */}
          <section className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-100 rounded-lg">
                <CheckCircle className="w-6 h-6 text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">The Solution</h2>
            </div>
            <div className="prose prose-lg max-w-none">
              <div
                dangerouslySetInnerHTML={{ __html: caseStudyData.solutions }}
                className="prose-headings:text-gray-900 prose-p:text-gray-600 prose-li:text-gray-600 prose-strong:text-gray-900 prose-headings:font-semibold"
              />
            </div>
          </section>

          {/* Results Section */}
          <section className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-green-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">The Results</h2>
            </div>
            <div className="prose prose-lg max-w-none">
              <div
                dangerouslySetInnerHTML={{ __html: caseStudyData.results }}
                className="prose-headings:text-gray-900 prose-p:text-gray-600 prose-li:text-gray-600 prose-strong:text-gray-900 prose-headings:font-semibold"
              />
            </div>
          </section>

          {/* Tech Stack */}
          <section className="bg-white rounded-xl border border-gray-200 p-5">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Technology Stack
            </h2>
            <div className="flex flex-wrap gap-3">
              {caseStudyData.techStack.map((tech, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Call to Action */}
          <div className="mt-12 p-6 bg-neutral-100 rounded-xl  text-center">
            <h3 className="text-xl font-bold mb-2">
              Ready to Transform Your Project?
            </h3>
            <p className="text-gray-700 mb-4">
              Let's work together to create exceptional digital experiences that
              drive results.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              {/* <Button
                asChild
                className="bg-white text-gray-900 hover:bg-gray-100"
              >
                <Link
                  href={caseStudyData.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Live Project
                </Link>
              </Button> */}
              <Button
                asChild
                variant="outline"
                className="border-white  hover:text-gray-900"
              >
                <Link href="/contact">
                  Start a Project
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <ContactSection />
      <Footer />
    </div>
  );
};

export default CaseStudyDetailsPage;
