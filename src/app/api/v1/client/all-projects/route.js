import { db } from "@/db";
import { projects } from "@/db/schema";
import { desc } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const allProjectsData = await db
      .select({
        projectName: projects.projectName,
        slug: projects.slug,
        cardDescription: projects.cardDescription,
        liveUrl: projects.liveUrl,
        techStack: projects.techStack,
        completionYear: projects.completionYear,
        duration: projects.duration,
        complexity: projects.complexity,
        status: projects.status,
      })
      .from(projects)
      .orderBy(desc(projects.createdAt))
      .limit(10);

    return NextResponse.json(allProjectsData, { status: 200 });
  } catch (error) {
    console.error("Error fetching projects:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
