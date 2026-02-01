import { db } from "@/db";
import { caseStudies } from "@/db/schema";
import { desc } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const allCaseStudiesData = await db
      .select({
        title: caseStudies.title,
        slug: caseStudies.slug,
        description: caseStudies.description,
        techStack: caseStudies.techStack,
        duration: caseStudies.duration,
        teamSize: caseStudies.teamSize,
        completionYear: caseStudies.completionYear,
        stats: caseStudies.stats,
      })
      .from(caseStudies)
      .orderBy(desc(caseStudies.createdAt))
      .limit(10);

    return NextResponse.json(allCaseStudiesData, { status: 200 });
  } catch (error) {
    console.error("Error fetching case studies:", error);
    return NextResponse.json(
      { error: "Failed to fetch case studies" },
      { status: 500 }
    );
  }
}
