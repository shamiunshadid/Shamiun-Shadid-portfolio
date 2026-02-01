import { caseStudies } from "@/db/schema";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { NextResponse } from "next/server";

export async function GET(req, { params }) {
  try {
    const { caseStudySlug } = await params;
    console.log(caseStudySlug);

    if (!caseStudySlug) {
      return NextResponse.json(
        { success: false, message: "Case study slug is required" },
        { status: 400 }
      );
    }

    const caseStudy = await db.query.caseStudies.findFirst({
      where: eq(caseStudies.slug, caseStudySlug),
    });

    if (!caseStudy) {
      return NextResponse.json(
        { success: false, message: "Case study not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, caseStudy },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching case study details:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
