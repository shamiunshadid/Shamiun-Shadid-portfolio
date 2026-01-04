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
import dynamic from 'next/dynamic';
import { toast } from "sonner"
import axios from "axios";

// import { createClient } from '@/utils/supabase/client' // Import the browser client





// Dynamically import the Lexical editor to avoid SSR issues
const LexicalEditor = dynamic(() => import('@/components/LexicalEditor'), {
  ssr: false,
  loading: () => (
    <div className="min-h-[300px] border border-gray-200 rounded-lg p-4 bg-gray-50 flex items-center justify-center">
      <p>Loading editor...</p>
    </div>
  )
});

export default function Page() {


  // const supabase = createClient()

  const [projectName, setProjectName] = useState("");
  const [cardDescription, setCardDescription] = useState("");
  const [techStack, setTechStack] = useState("");
  const [liveUrl, setLiveUrl] = useState("");
  const [completionYear, setCompletionYear] = useState("");
  const [duration, setDuration] = useState("");
  const [complexity, setComplexity] = useState("");
  const [status, setStatus] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [category, setCategory] = useState("");
  const [htmlContent, setHtmlContent] = useState("");
  const [loading, setLoading] = useState(false);



  const generateSlug = (title) => {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
  };


  const handleSubmit = async(e) => {
    e.preventDefault();
    setLoading(true);


    const slug = generateSlug(projectName);
    // // This is the code that uploads the content and data to the database [starts here]
    // // Insert data into the 'projects' table
    // const { data, error } = await supabase
    //   .from('projects')
    //   .insert([
    //     {
    //       title: projectName,
    //       slug: slug,
    //       card_description: cardDescription,
    //       tech_stack: techStack.split(',').map(tech => tech.trim()), // Convert string to array
    //       live_url: liveUrl,
    //       completion_year: completionYear,
    //       duration: duration,
    //       complexity: complexity,
    //       status: status,
    //       team_size: teamSize,
    //       category: category,
    //       content: htmlContent, // HTML from Lexical editor
    //     }
    //   ])

    // if (error) {
    //   console.error('Error inserting data:', error)
    //   toast("There was an error saving the project!")
    // } else {
    //   // console.log('Project saved successfully:', data)
    //   // Reset form or redirect
    //   toast("Project added successfully")
    // }

    // // [Ends here]


    
    
    
    
    const projectData = {
      projectName: projectName,      
      slug: slug,
      cardDescription: cardDescription,
      category,
      liveUrl,
      techStack: techStack.split(",").map(tech => tech.trim()),
      completionYear,
      duration,
      complexity,
      status,
      teamSize,
      fullProjectDetails: htmlContent,
    };
    
    try {
      const response = await axios.post("/api/v1/admin/projects", projectData)
      console.log("Project added successfully:", response.data);
      toast.success("Project added successfully")
    } catch (error) {
      console.error("Error adding project:", error);
      toast.error("There was an error adding the project!")
    } finally {
      setLoading(false);
    }
    

    // Reset form
    setProjectName("");
    setCardDescription("");
    setTechStack("");
    setLiveUrl("");
    setCompletionYear("");
    setDuration("");
    setComplexity("");
    setStatus("");
    setTeamSize("");
    setCategory("");
    setHtmlContent("");
    
    // alert("Project data logged to console. Check developer tools!");
  };

  const handleEditorChange = (html) => {
    setHtmlContent(html);
  };

  // Generate current and previous years for completion year dropdown
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 5 }, (_, i) => currentYear - i);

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
                <div className="max-w-4xl mx-auto">
                  <Card>
                    <CardHeader>
                      <CardTitle>Add New Project</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Project Name */}
                        <div className="space-y-2">
                          <Label htmlFor="projectName">Project Name *</Label>
                          <Input
                            id="projectName"
                            value={projectName}
                            onChange={(e) => setProjectName(e.target.value)}
                            placeholder="Enter project name"
                            required
                          />
                        </div>

                        {/* Small description for card */}
                        <div className="space-y-2">
                          <Label htmlFor="cardDescription">Card Description *</Label>
                          <Input
                            id="cardDescription"
                            value={cardDescription}
                            onChange={(e) => setCardDescription(e.target.value)}
                            placeholder="Enter a small description. It will show on card"
                            required
                          />
                        </div>

                        {/* Category */}
                        <div className="space-y-2">
                          <Label htmlFor="category">Category *</Label>
                          <Input
                            id="category"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            placeholder="E.g., E-Commerce, Mobile App, Dashboard, etc."
                            required
                          />
                        </div>

                        {/* Live URL */}
                        <div className="space-y-2">
                          <Label htmlFor="liveUrl">Live URL *</Label>
                          <Input
                            id="liveUrl"
                            type="url"
                            value={liveUrl}
                            onChange={(e) => setLiveUrl(e.target.value)}
                            placeholder="https://your-project.com"
                            required
                          />
                        </div>

                        {/* Tech Stack */}
                        <div className="space-y-2">
                          <Label htmlFor="techStack">
                            Tech Stack (comma separated) *
                          </Label>
                          <Input
                            id="techStack"
                            value={techStack}
                            onChange={(e) => setTechStack(e.target.value)}
                            placeholder="Next.js, React, Tailwind CSS, Supabase"
                            required
                          />
                        </div>

                        {/* Project Details Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {/* Completion Year */}
                          <div className="space-y-2">
                            <Label htmlFor="completionYear">Completion Year *</Label>
                            <Select value={completionYear} onValueChange={setCompletionYear} required>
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

                          {/* Duration */}
                          <div className="space-y-2">
                            <Label htmlFor="duration">Duration *</Label>
                            <Input
                              id="duration"
                              value={duration}
                              onChange={(e) => setDuration(e.target.value)}
                              placeholder="E.g., 3 months, 6 weeks"
                              required
                            />
                          </div>

                          {/* Complexity */}
                          <div className="space-y-2">
                            <Label htmlFor="complexity">Complexity *</Label>
                            <Select value={complexity} onValueChange={setComplexity} required>
                              <SelectTrigger>
                                <SelectValue placeholder="Select complexity level" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Easy">Easy</SelectItem>
                                <SelectItem value="Intermediate">Intermediate</SelectItem>
                                <SelectItem value="Advanced">Advanced</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          {/* Status */}
                          <div className="space-y-2">
                            <Label htmlFor="status">Status *</Label>
                            <Select value={status} onValueChange={setStatus} required>
                              <SelectTrigger>
                                <SelectValue placeholder="Select project status" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Completed">Completed</SelectItem>
                                <SelectItem value="In Progress">In Progress</SelectItem>
                                <SelectItem value="Planning">Planning</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          {/* Team Size */}
                          <div className="space-y-2">
                            <Label htmlFor="teamSize">Team Size *</Label>
                            <Input
                              id="teamSize"
                              value={teamSize}
                              onChange={(e) => setTeamSize(e.target.value)}
                              placeholder="E.g., 3 developers, Solo project"
                              required
                            />
                          </div>

                          {/* Empty div for grid alignment */}
                          <div></div>
                        </div>

                        {/* Rich Text Editor */}
                        <div className="space-y-2">
                          <Label>Project Details / Case Study *</Label>
                          <LexicalEditor onContentChange={handleEditorChange} />
                        </div>

                        {/* Form Preview (Optional) */}
                        <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                          <h3 className="font-semibold text-gray-900 mb-2">Form Preview</h3>
                          <div className="text-sm text-gray-600 space-y-1">
                            <p><strong>Project Name:</strong> {projectName || "Not set"}</p>
                            <p><strong>Category:</strong> {category || "Not set"}</p>
                            <p><strong>Status:</strong> {status || "Not set"}</p>
                            <p><strong>Complexity:</strong> {complexity || "Not set"}</p>
                            <p><strong>Content Length:</strong> {htmlContent ? `${htmlContent.length} characters` : "Not set"}</p>
                          </div>
                        </div>

                        {/* Submit Button */}
                        <Button type="submit" className="w-full" size="lg" disabled={loading}>
                          {loading ? "Adding..." : "Add Project"}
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