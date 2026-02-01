
"use client"
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import ContactSection from "@/components/Home/ContactSection";
import Footer from "@/components/Home/Footer";
import Navbar from "@/components/Home/Navbar";
import { Button } from "@/components/ui/button";
import { 
  ExternalLink, 
  Calendar, 
  Clock, 
  Code2, 
  Star, 
  ArrowRight,
  Target,
  Users,
  ArrowLeft
} from "lucide-react";
import Link from "next/link";
import axios from "axios"
// import { createClient } from '@/utils/supabase/client';

const ProjectDetailsPage = () => {
  const params = useParams();
  const slug = params.slug;
  
  const [project, setProject] = useState(null);
  const [relatedProjects, setRelatedProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeProject, setActiveProject] = useState(null);

  // const supabase = createClient();

  // useEffect(() => {
  //   const fetchProjectData = async () => {
  //     try {
  //       setLoading(true);
        
  //       // Fetch the main project by slug
  //       const { data: projectData, error: projectError } = await supabase
  //         .from('projects')
  //         .select('*')
  //         .eq('slug', slug)
  //         .single();

  //       if (projectError) {
  //         throw new Error(`Failed to fetch project: ${projectError.message}`);
  //       }

  //       if (!projectData) {
  //         throw new Error('Project not found');
  //       }

  //       setProject(projectData);

  //       // Fetch related projects (same category, excluding current project)
  //       const { data: relatedData, error: relatedError } = await supabase
  //         .from('projects')
  //         .select('*')
  //         .eq('category', projectData.category)
  //         .neq('slug', slug)
  //         .limit(4);

  //       if (relatedError) {
  //         console.error('Error fetching related projects:', relatedError);
  //       } else {
  //         setRelatedProjects(relatedData || []);
  //       }

  //     } catch (err) {
  //       setError(err.message);
  //       console.error('Error:', err);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   if (slug) {
  //     fetchProjectData();
  //   }
  // }, [slug, supabase]);


  useEffect(() => {

    const response = async() => {
      setLoading(true);
      try{
        const res = await axios.get(`/api/v1/client/project-details/${slug}`);
        setProject(res.data.project);
        setRelatedProjects(res.data.relatedProjects);
      }catch(error){
        console.error(error);
        setError(error.message);
      }finally{
        setLoading(false);
      }
    }
    response();
  }, [])
  

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 mt-20">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading project details...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }
  if (!project) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 mt-20">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading project details...</p>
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
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Project Not Found</h1>
            <p className="text-gray-600 mb-6">{error}</p>
            <Link 
              href="/all-projects" 
              className="inline-flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Projects
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // If no project data
  // if (!project) {
  //   return (
  //     <div className="min-h-screen">
  //       <Navbar />
  //       <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 mt-20">
  //         <div className="text-center">
  //           <h1 className="text-2xl font-bold text-gray-900 mb-4">Project Not Found</h1>
  //           <p className="text-gray-600 mb-6">The project you're looking for doesn't exist.</p>
  //           <Link 
  //             href="/all-projects" 
  //             className="inline-flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
  //           >
  //             <ArrowLeft className="w-4 h-4" />
  //             Back to Projects
  //           </Link>
  //         </div>
  //       </div>
  //     </div>
  //   );
  // }

  return (
    <div className="min-h-screen mt-15">
      <Navbar />


      {/* Hero Section */}
      <div className="">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
          <div className="flex flex-col lg:flex-row gap-8 ">

            {/* Project Details */}
            <div className="flex-grow">
              <div className="flex flex-col sm:items-start sm:justify-between gap-4 mb-6 ">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
                      {project.projectName}
                    </h1>
                    {/* {project.featured && (
                      <div className="bg-gradient-to-r from-amber-400 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                        <Star className="w-3 h-3" />
                        Featured
                      </div>
                    )} */}
                  </div>
                  <p className="text-md text-gray-700 max-w-3xl">
                    {project.cardDescription}
                  </p>
                </div>

                <Button asChild variant={"outline"} className=" mt-2">
                  <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4" />
                    Live link
                  </Link>
                </Button>
              </div>

              {/* Project Metadata Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 mt-8">
                <div className="bg-gray-50 rounded-lg p-4 text-center">
                  <div className="flex items-center justify-center gap-1 text-sm font-semibold text-gray-900 mb-1">
                    <Calendar className="w-4 h-4" />
                    {project.completionYear}
                  </div>
                  <div className="text-xs text-gray-500">Completed</div>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-4 text-center">
                  <div className="flex items-center justify-center gap-1 text-sm font-semibold text-gray-900 mb-1">
                    <Clock className="w-4 h-4" />
                    {project.duration}
                  </div>
                  <div className="text-xs text-gray-500">Duration</div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 text-center">
                  <div className="text-sm font-semibold text-gray-900 mb-1 capitalize">
                    {project.complexity}
                  </div>
                  <div className="text-xs text-gray-500">Complexity</div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 text-center">
                  <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                    project.status === "Completed" 
                      ? "bg-green-100 text-green-800" 
                      : project.status === "In Progress"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-gray-100 text-gray-800"
                  }`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${
                      project.status === "Completed" 
                        ? "bg-green-500" 
                        : project.status === "In Progress"
                        ? "bg-blue-500"
                        : "bg-gray-500"
                    }`} />
                    {project.status}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">Status</div>
                </div>
              </div>

              {/* Tech Stack */}
              <div>
                <div className="flex items-center gap-2 mb-3 mt-8">
                  <Code2 className="w-5 h-5 text-gray-400" />
                  <span className="text-lg font-semibold text-gray-900">Tech Stack</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.techStack && project.techStack.map((tech, index) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 bg-blue-100 text-blue-800 rounded-sm text-sm font-medium hover:bg-blue-200 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-5">
        <div className="space-y-6">
          {/* Sidebar - Project Highlights */}
          <div className="lg:col-span-1 space-y-6">
            {/* Team & Category */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h3 className="font-semibold text-gray-900 mb-4">Project Info</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">Team: {project.teamSize}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-600">Category: {project.category}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content - HTML from Editor */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <article className="prose prose-lg max-w-none">
                <div 
                  dangerouslySetInnerHTML={{ __html: project.fullProjectDetails }}
                  className="prose-headings:text-gray-900 prose-p:text-gray-600 prose-li:text-gray-600 prose-strong:text-gray-900 prose-headings:font-semibold prose-h2:text-2xl prose-h3:text-xl"
                />
              </article>

              {/* Call to Action */}
              <div className="mt-12 p-6 bg-neutral-100 rounded-xl text-center">
                <h3 className="text-xl font-bold mb-2">Interested in this project?</h3>
                <p className="text-gray-700 mb-4">
                  Let's discuss how we can build something amazing together.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button asChild className="bg-white text-gray-900 hover:bg-gray-100">
                    <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Live Project
                    </Link>
                  </Button>
                  <Button asChild variant="outline" className="border-white hover:text-gray-900">
                    <Link href="/contact">
                      Start a Project
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Projects */}
        {relatedProjects.length > 0 && (
          <div className="mt-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-gray-900">More Projects</h2>
              <Link 
                href="/all-projects" 
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium"
              >
                View All Projects
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedProjects.map((relatedProject, index) => (
                <ProjectCard
                  key={relatedProject.id}
                  project={relatedProject}
                  index={index}
                  isActive={activeProject === relatedProject.id}
                  onHover={setActiveProject}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <ContactSection />
      <Footer />
    </div>
  );
};

// ProjectCard component for related projects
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
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500" />

      {/* Main card */}
      <div className="group relative bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 h-full flex flex-col">
        {/* Hover Mask */}
        <div 
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{ maskImage, WebkitMaskImage: maskImage }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl" />
        </div>

        {/* Featured Badge */}
        {project.featured && (
          <div className="absolute -top-2 -right-2 bg-gradient-to-r from-amber-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 z-10">
            <Star className="w-3 h-3" />
            Featured
          </div>
        )}

        {/* Header Section */}
        <div className="flex items-start justify-between mb-6 z-10">
          <div className="flex items-center gap-3">
            <div>
              <h3 className="text-xl font-bold text-gray-900 group-hover:text-gray-800 transition-colors">
                {project.title}
              </h3>
              <div className="flex items-center gap-3 mt-3">
                <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                  project.status === "Completed" 
                    ? "bg-green-100 text-green-800" 
                    : project.status === "In Progress"
                    ? "bg-blue-100 text-blue-800"
                    : "bg-gray-100 text-gray-800"
                }`}>
                  <div className={`w-1.5 h-1.5 rounded-full ${
                    project.status === "Completed" 
                      ? "bg-green-500" 
                      : project.status === "In Progress"
                      ? "bg-blue-500"
                      : "bg-gray-500"
                  }`} />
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
          {project.card_description}
        </p>

        {/* Tech Stack */}
        <div className="mb-6 z-10">
          <div className="flex items-center gap-2 mb-3">
            <Code2 className="w-4 h-4 text-gray-400" />
            <span className="text-sm font-medium text-gray-700">Tech Stack</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {project.tech_stack && project.tech_stack.slice(0, 4).map((tech, idx) => (
              <span 
                key={idx}
                className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs font-medium"
              >
                {tech}
              </span>
            ))}
            {project.tech_stack && project.tech_stack.length > 4 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-500 rounded-md text-xs">
                +{project.tech_stack.length - 4}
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
                {project.completion_year}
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
            href={project.live_url}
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

export default ProjectDetailsPage;