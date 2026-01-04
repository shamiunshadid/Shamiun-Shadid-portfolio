"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Edit, Trash } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";

export default function Page() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const fetchProjects = async () => {
    try {
      const response = await axios.get("/api/v1/admin/case-studies");
      if (response.data && response.data.caseStudies) {
        setProjects(response.data.caseStudies);
      }
    } catch (error) {
      console.error("Error fetching projects:", error);
      toast.error("Failed to load projects");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleDelete = async () => {
    if (!selectedProject) return;

    try {
      await axios.delete(`/api/v1/admin/case-studies/${selectedProject.id}`);
      setProjects(projects.filter((p) => p.id !== selectedProject.id));
      toast.success("Case study deleted successfully");
      setIsDeleteDialogOpen(false);
    } catch (error) {
      console.error("Error deleting case study:", error);
      toast.error("Failed to delete case study");
    }
  };

  return (
    <SidebarProvider
      style={{
        "--sidebar-width": "calc(var(--spacing) * 72)",
        "--header-height": "calc(var(--spacing) * 12)",
      }}
    >
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-2">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              <div className="px-4 lg:px-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold tracking-tight">
                    All Case Studies
                  </h2>
                  <Link href="/dashboard/case-study">
                    <Button>Add New Case Study</Button>
                  </Link>
                </div>

                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Created At</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {loading ? (
                        <TableRow>
                          <TableCell colSpan={3} className="h-24 text-center">
                            Loading...
                          </TableCell>
                        </TableRow>
                      ) : projects.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={3} className="h-24 text-center">
                            No case studies found.
                          </TableCell>
                        </TableRow>
                      ) : (
                        projects.map((project) => (
                          <TableRow key={project.id}>
                            <TableCell className="font-medium">
                              {project.title}
                            </TableCell>
                            <TableCell>
                              {project.createdAt
                                ? new Date(
                                    project.createdAt
                                  ).toLocaleDateString()
                                : "N/A"}
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="flex justify-end gap-2">
                                <Link
                                  href={`/dashboard/case-studies?id=${project.id}`}
                                >
                                  <Button
                                    variant="outline"
                                    size="icon"
                                    className="cursor-pointer"
                                  >
                                    <Edit className="h-4 w-4" />
                                  </Button>
                                </Link>

                                <Dialog
                                  open={
                                    isDeleteDialogOpen &&
                                    selectedProject?.id === project.id
                                  }
                                  onOpenChange={(open) => {
                                    setIsDeleteDialogOpen(open);
                                    if (open) setSelectedProject(project);
                                    else setSelectedProject(null);
                                  }}
                                >
                                  <DialogTrigger asChild>
                                    <Button
                                      variant="destructive"
                                      size="icon"
                                      onClick={() =>
                                        setSelectedProject(project)
                                      }
                                      className="cursor-pointer"
                                    >
                                      <Trash className="h-4 w-4" />
                                    </Button>
                                  </DialogTrigger>
                                  <DialogContent>
                                    <DialogHeader>
                                      <DialogTitle>Are you sure?</DialogTitle>
                                      <DialogDescription>
                                        This action cannot be undone. This will
                                        permanently delete the project "
                                        {project.projectName}".
                                      </DialogDescription>
                                    </DialogHeader>
                                    <DialogFooter>
                                      <DialogClose asChild>
                                        <Button variant="outline">
                                          Cancel
                                        </Button>
                                      </DialogClose>
                                      <Button
                                        variant="destructive"
                                        onClick={handleDelete}
                                        className="cursor-pointer"
                                      >
                                        Confirm
                                      </Button>
                                    </DialogFooter>
                                  </DialogContent>
                                </Dialog>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
