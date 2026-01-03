import { db } from "@/db";
import { projects } from "@/db/schema";
import { desc } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  try {
    const allProjects = await db
      .select()
      .from(projects)
      .orderBy(desc(projects.createdAt));
    return NextResponse.json(
      {
        message: "Projects fetched successfully",
        projects: allProjects,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching projects:", error);
    return NextResponse.json(
      { error: "Failed to fetch projects" },
      { status: 500 }
    );
  }
}

// add a new project through admin dashboard
export async function POST(request) {
  try {
    const {
      projectName,
      slug,
      cardDescription,
      category,
      liveUrl,
      techStack,
      completionYear,
      duration,
      complexity,
      status,
      teamSize,
      fullProjectDetails,
    } = await request.json();

    if (
      !projectName ||
      !slug ||
      !cardDescription ||
      !category ||
      !liveUrl ||
      !techStack ||
      !completionYear ||
      !duration ||
      !complexity ||
      !status ||
      !teamSize ||
      !fullProjectDetails
    ) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }
    const newProject = await db.insert(projects).values({
      projectName,
      slug,
      cardDescription,
      category,
      liveUrl,
      techStack,
      completionYear,
      duration,
      complexity,
      status,
      teamSize,
      fullProjectDetails,
    });

    return NextResponse.json(
      { message: "Project created successfully", project: newProject },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating project:", error);
    return NextResponse.json(
      { error: "Failed to create project" },
      { status: 500 }
    );
  }
}
