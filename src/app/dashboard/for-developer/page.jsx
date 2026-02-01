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
import dynamic from 'next/dynamic';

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
  const [projectName, setProjectName] = useState("");
  const [cardDescription, setCardDescription] = useState("");
  const [techStack, setTechStack] = useState("");
  const [liveUrl, setLiveUrl] = useState("");
  const [htmlContent, setHtmlContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const projectData = {
      name: projectName,
      cardDescription: cardDescription,
      techStack: techStack.split(",").map(tech => tech.trim()),
      liveUrl,
      content: htmlContent,
      createdAt: new Date().toISOString(),
    };
    
    console.log("Project Data:", projectData);
    
    // Reset form
    setProjectName("");
    setCardDescription("");
    setTechStack("");
    setLiveUrl("");
    setHtmlContent("");
    
    // alert("Project data logged to console. Check developer tools!");
  };

  const handleEditorChange = (html) => {
    setHtmlContent(html);
  };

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
                          <Label htmlFor="projectName">Project Name</Label>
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
                          <Label htmlFor="cardDescription">Card Description</Label>
                          <Input
                            id="cardDescription"
                            value={cardDescription}
                            onChange={(e) => setCardDescription(e.target.value)}
                            placeholder="Enter a small description. It will show on card"
                            required
                          />
                        </div>

                        {/* Tech Stack */}
                        <div className="space-y-2">
                          <Label htmlFor="techStack">
                            Tech Stack (comma separated)
                          </Label>
                          <Input
                            id="techStack"
                            value={techStack}
                            onChange={(e) => setTechStack(e.target.value)}
                            placeholder="Next.js, React, Tailwind CSS, Supabase"
                            required
                          />
                        </div>

                        {/* Live URL */}
                        <div className="space-y-2">
                          <Label htmlFor="liveUrl">Live URL</Label>
                          <Input
                            id="liveUrl"
                            type="url"
                            value={liveUrl}
                            onChange={(e) => setLiveUrl(e.target.value)}
                            placeholder="https://your-project.com"
                            required
                          />
                        </div>

                        {/* Rich Text Editor */}
                        <div className="space-y-2">
                          <Label>Project Details / Case Study</Label>
                          <LexicalEditor onContentChange={handleEditorChange} />
                        </div>

                        {/* HTML Preview (optional, for debugging) */}
                        {/* {htmlContent && (
                          <div className="space-y-2">
                            <Label>HTML Preview</Label>
                            <div className="p-4 border border-gray-200 rounded-lg bg-gray-50 text-xs max-h-32 overflow-auto">
                              <pre>{htmlContent.substring(0, 500)}...</pre>
                            </div>
                          </div>
                        )} */}

                        {/* Submit Button */}
                        <Button type="submit" className="w-full">
                          Add Project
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