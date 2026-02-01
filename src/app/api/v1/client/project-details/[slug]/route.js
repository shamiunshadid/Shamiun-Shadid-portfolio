import { NextResponse } from "next/server";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { eq, ne, and } from "drizzle-orm";

export async function GET(req, {params}) {
  try {
    // const { searchParams } = new URL(req.url);
    // const slug = searchParams.get("slug");
    const {slug} = await params;
    // Validate the request
    if (!slug) {
      return NextResponse.json(
        { success: false, message: "Slug is required" },
        { status: 400 }
      );
    }

    // Fetch project details
    // Uses parameterized queries for security against SQL injection
    const project = await db.query.projects.findFirst({
      where: eq(projects.slug, slug),
    });
    
    // Check availability
    if (!project) {
      return NextResponse.json(
        { success: false, message: "Project not found" },
        { status: 404 }
      );
    }

    // Optimization: Fetch related projects in the same request
    const relatedProjects = await db.query.projects.findMany({
      where: and(
        eq(projects.category, project.category),
        ne(projects.slug, slug)
      ),
      limit: 4,
      columns: {
        id: true,
        projectName: true,
        slug: true,
        category: true,
        cardDescription: true,
        completionYear: true,
        duration: true,
        complexity: true,
        status: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        project,
        relatedProjects,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching project details:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
