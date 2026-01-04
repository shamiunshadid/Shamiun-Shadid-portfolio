import { db } from "@/db";
import { caseStudies } from "@/db/schema";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const caseStudyData = await db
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
      .limit(4);

    return NextResponse.json(caseStudyData, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch case studies" },
      { status: 500 }
    );
  }
}
