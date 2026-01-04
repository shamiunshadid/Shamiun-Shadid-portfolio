"use client";

import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import dynamic from 'next/dynamic';
import { toast } from "sonner"
import { Plus, Trash2 } from "lucide-react";
import axios from "axios";
// import { createClient } from '@/utils/supabase/client'

// Dynamically import the Lexical editor to avoid SSR issues
const LexicalEditor = dynamic(() => import('@/components/LexicalEditor'), {
  ssr: false,
  loading: () => (
    <div className="min-h-[200px] border border-gray-200 rounded-lg p-4 bg-gray-50 flex items-center justify-center">
      <p>Loading editor...</p>
    </div>
  )
});

export default function Page() {
  // const supabase = createClient()

  // Form states
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [duration, setDuration] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [status, setStatus] = useState("");
  const [complexity, setComplexity] = useState("");
  const [year, setYear] = useState("");
  const [techStack, setTechStack] = useState("");
  const [loading, setLoading] = useState(false);
  
  // Stats fields
  const [stats, setStats] = useState([
    { metric: "", label: "" },
    { metric: "", label: "" },
    { metric: "", label: "" },
    { metric: "", label: "" }
  ]);
  
  // Rich text editor states
  const [overviewContent, setOverviewContent] = useState("");
  const [challengeContent, setChallengeContent] = useState("");
  const [solutionContent, setSolutionContent] = useState("");
  const [resultContent, setResultContent] = useState("");

  const generateSlug = (title) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
  };

  const handleStatChange = (index, field, value) => {
    const updatedStats = [...stats];
    updatedStats[index][field] = value;
    setStats(updatedStats);
  };

  const addStatField = () => {
    setStats([...stats, { metric: "", label: "" }]);
  };

  const removeStatField = (index) => {
    if (stats.length > 1) {
      const updatedStats = stats.filter((_, i) => i !== index);
      setStats(updatedStats);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const slug = generateSlug(title);
      
      // Filter out empty stats
      const filteredStats = stats.filter(stat => stat.metric.trim() && stat.label.trim());
      
      const caseStudyData = {
        title,
        slug,
        description,
        category,
        techStack: techStack.split(",").map(tech => tech.trim()),
        duration,
        teamSize,
        completionYear: year,
        status,
        complexity,
        stats: filteredStats,
        overview: overviewContent,
        challenges: challengeContent,
        solutions: solutionContent,
        results: resultContent,
      };

      const response = await axios.post("/api/v1/admin/case-studies", caseStudyData);
      console.log("Case study added successfully!", response.data);
      
      toast.success("Case study added successfully!");


        
        // Reset form
        setTitle("");
        setDescription("");
        setCategory("");
        setDuration("");
        setTeamSize("");
        setStatus("");
        setComplexity("");
        setYear("");
        setTechStack("");
        setStats([
          { metric: "", label: "" },
          { metric: "", label: "" },
          { metric: "", label: "" },
          { metric: "", label: "" }
        ]);
        setOverviewContent("");
        setChallengeContent("");
        setSolutionContent("");
        setResultContent("");
        
    } catch (error) {
      console.error('Unexpected error:', error);
      toast.error("An unexpected error occurred!");
    } finally {
      setLoading(false);
    }
  };

  // Generate current and previous years for completion year dropdown
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 10 }, (_, i) => currentYear - i);

  return (
    <SidebarProvider
      style={{
        "--sidebar-width": "calc(var(--spacing) * 72)",
        "--header-height": "calc(var(--spacing) * 12)"
      }}
    >
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              <div className="px-4 lg:px-6">
                {/* Start */}
                <div className="max-w-6xl mx-auto">
                  <Card>
                    <CardHeader>
                      <CardTitle>Add New Case Study</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Basic Information */}
                        <div className="space-y-6">
                          <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                            Basic Information
                          </h3>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Title */}
                            <div className="space-y-2">
                              <Label htmlFor="title">Title *</Label>
                              <Input
                                id="title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="Enter case study title"
                                required
                                disabled={loading}
                              />
                            </div>

                            {/* Category */}
                            <div className="space-y-2">
                              <Label htmlFor="category">Category *</Label>
                              <Input
                                id="category"
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                placeholder="E.g., E-Commerce, Mobile App, SaaS"
                                required
                                disabled={loading}
                              />
                            </div>

                            {/* Description */}
                            <div className="md:col-span-2 space-y-2">
                              <Label htmlFor="description">Description *</Label>
                              <Input
                                id="description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Enter a brief description of the case study"
                                required
                                disabled={loading}
                              />
                            </div>

                            {/* Tech Stack */}
                            <div className="md:col-span-2 space-y-2">
                              <Label htmlFor="techStack">
                                Tech Stack (comma separated) *
                              </Label>
                              <Input
                                id="techStack"
                                value={techStack}
                                onChange={(e) => setTechStack(e.target.value)}
                                placeholder="Next.js, React, Tailwind CSS, Supabase"
                                required
                                disabled={loading}
                              />
                            </div>
                          </div>

                          {/* Project Details Grid */}
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {/* Duration */}
                            <div className="space-y-2">
                              <Label htmlFor="duration">Duration *</Label>
                              <Input
                                id="duration"
                                value={duration}
                                onChange={(e) => setDuration(e.target.value)}
                                placeholder="E.g., 3 months, 6 weeks"
                                required
                                disabled={loading}
                              />
                            </div>

                            {/* Team Size */}
                            <div className="space-y-2">
                              <Label htmlFor="teamSize">Team Size *</Label>
                              <Input
                                id="teamSize"
                                value={teamSize}
                                onChange={(e) => setTeamSize(e.target.value)}
                                placeholder="E.g., 4 developers, Solo project"
                                required
                                disabled={loading}
                              />
                            </div>

                            {/* Year */}
                            <div className="space-y-2">
                              <Label htmlFor="year">Completion Year *</Label>
                              <Select value={year} onValueChange={setYear} required disabled={loading}>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select year" />
                                </SelectTrigger>
                                <SelectContent>
                                  {years.map((year) => (
                                    <SelectItem key={year} value={year.toString()}>
                                      {year}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>

                            {/* Status */}
                            <div className="space-y-2">
                              <Label htmlFor="status">Status *</Label>
                              <Select value={status} onValueChange={setStatus} required disabled={loading}>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select status" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="Completed">Completed</SelectItem>
                                  <SelectItem value="In Progress">In Progress</SelectItem>
                                  <SelectItem value="Planning">Planning</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>

                            {/* Complexity */}
                            <div className="space-y-2">
                              <Label htmlFor="complexity">Complexity *</Label>
                              <Select value={complexity} onValueChange={setComplexity} required disabled={loading}>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select complexity" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="Easy">Easy</SelectItem>
                                  <SelectItem value="Intermediate">Intermediate</SelectItem>
                                  <SelectItem value="Advanced">Advanced</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>
                        </div>

                        {/* Stats Section */}
                        <div className="space-y-6">
                          <div className="flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-gray-900">
                              Key Results & Metrics
                            </h3>
                            <Button
                              type="button"
                              onClick={addStatField}
                              variant="outline"
                              size="sm"
                              className="flex items-center gap-2"
                              disabled={loading}
                            >
                              <Plus className="w-4 h-4" />
                              Add Metric
                            </Button>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {stats.map((stat, index) => (
                              <div key={index} className="flex items-end gap-3 p-4 border border-gray-200 rounded-lg bg-gray-50">
                                <div className="flex-1 space-y-2">
                                  <Label htmlFor={`stat-metric-${index}`}>
                                    Metric {index + 1} *
                                  </Label>
                                  <Input
                                    id={`stat-metric-${index}`}
                                    value={stat.metric}
                                    onChange={(e) => handleStatChange(index, 'metric', e.target.value)}
                                    placeholder="E.g., 40%, 2.1s, 500+"
                                    required
                                    disabled={loading}
                                  />
                                </div>
                                <div className="flex-1 space-y-2">
                                  <Label htmlFor={`stat-label-${index}`}>
                                    Label {index + 1} *
                                  </Label>
                                  <Input
                                    id={`stat-label-${index}`}
                                    value={stat.label}
                                    onChange={(e) => handleStatChange(index, 'label', e.target.value)}
                                    placeholder="E.g., Increase in conversion rate"
                                    required
                                    disabled={loading}
                                  />
                                </div>
                                {stats.length > 1 && (
                                  <Button
                                    type="button"
                                    onClick={() => removeStatField(index)}
                                    variant="ghost"
                                    size="icon"
                                    className="flex-shrink-0 text-gray-500 hover:text-red-500"
                                    disabled={loading}
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                )}
                              </div>
                            ))}
                          </div>
                          
                          <p className="text-sm text-gray-500">
                            These metrics will be displayed prominently in the case study header to highlight key achievements.
                          </p>
                        </div>

                        {/* Case Study Content */}
                        <div className="space-y-6">
                          <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                            Case Study Content
                          </h3>

                          <Tabs defaultValue="overview" className="space-y-4">
                            <TabsList className="grid grid-cols-4 w-full">
                              <TabsTrigger value="overview" disabled={loading}>Overview</TabsTrigger>
                              <TabsTrigger value="challenge" disabled={loading}>Challenge</TabsTrigger>
                              <TabsTrigger value="solution" disabled={loading}>Solution</TabsTrigger>
                              <TabsTrigger value="result" disabled={loading}>Result</TabsTrigger>
                            </TabsList>

                            {/* Overview Tab */}
                            <TabsContent value="overview" className="space-y-4">
                              <div className="space-y-2">
                                <Label>Overview *</Label>
                                <p className="text-sm text-gray-500">
                                  Provide background information, project goals, and context for this case study.
                                </p>
                                <LexicalEditor 
                                  onContentChange={setOverviewContent}
                                  placeholder="Describe the project background, goals, and overall context..."
                                  disabled={loading}
                                />
                              </div>
                            </TabsContent>

                            {/* Challenge Tab */}
                            <TabsContent value="challenge" className="space-y-4">
                              <div className="space-y-2">
                                <Label>Challenge *</Label>
                                <p className="text-sm text-gray-500">
                                  Describe the problems, obstacles, and challenges faced in this project.
                                </p>
                                <LexicalEditor 
                                  onContentChange={setChallengeContent}
                                  placeholder="Explain the main challenges, pain points, and problems that needed to be solved..."
                                  disabled={loading}
                                />
                              </div>
                            </TabsContent>

                            {/* Solution Tab */}
                            <TabsContent value="solution" className="space-y-4">
                              <div className="space-y-2">
                                <Label>Solution *</Label>
                                <p className="text-sm text-gray-500">
                                  Detail your approach, methodology, and the solutions implemented.
                                </p>
                                <LexicalEditor 
                                  onContentChange={setSolutionContent}
                                  placeholder="Describe your approach, the solutions implemented, and the reasoning behind your decisions..."
                                  disabled={loading}
                                />
                              </div>
                            </TabsContent>

                            {/* Result Tab */}
                            <TabsContent value="result" className="space-y-4">
                              <div className="space-y-2">
                                <Label>Result *</Label>
                                <p className="text-sm text-gray-500">
                                  Share the outcomes, metrics, and impact of the project.
                                </p>
                                <LexicalEditor 
                                  onContentChange={setResultContent}
                                  placeholder="Detail the results, measurable outcomes, impact, and lessons learned..."
                                  disabled={loading}
                                />
                              </div>
                            </TabsContent>
                          </Tabs>
                        </div>

                        {/* Form Preview */}
                        <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                          <h3 className="font-semibold text-gray-900 mb-2">Form Preview</h3>
                          <div className="text-sm text-gray-600 space-y-1">
                            <p><strong>Title:</strong> {title || "Not set"}</p>
                            <p><strong>Category:</strong> {category || "Not set"}</p>
                            <p><strong>Status:</strong> {status || "Not set"}</p>
                            <p><strong>Complexity:</strong> {complexity || "Not set"}</p>
                            <p><strong>Tech Stack:</strong> {techStack || "Not set"}</p>
                            <p><strong>Stats:</strong> {stats.filter(stat => stat.metric && stat.label).length} metrics set</p>
                            <p><strong>Overview Length:</strong> {overviewContent ? `${overviewContent.length} characters` : "Not set"}</p>
                            <p><strong>Challenge Length:</strong> {challengeContent ? `${challengeContent.length} characters` : "Not set"}</p>
                            <p><strong>Solution Length:</strong> {solutionContent ? `${solutionContent.length} characters` : "Not set"}</p>
                            <p><strong>Result Length:</strong> {resultContent ? `${resultContent.length} characters` : "Not set"}</p>
                          </div>
                        </div>

                        {/* Submit Button */}
                        <Button type="submit" className="w-full" size="lg" disabled={loading}>
                          {loading ? "Adding Case Study..." : "Add Case Study"}
                        </Button>
                      </form>
                    </CardContent>
                  </Card>
                </div>
                {/* End */}
              </div>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}