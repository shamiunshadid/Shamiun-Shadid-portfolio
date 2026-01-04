import { db } from "@/db";
import { caseStudies } from "@/db/schema";
import { desc } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const allCaseStudies = await db
      .select()
      .from(caseStudies)
      .orderBy(desc(caseStudies.createdAt));
    return NextResponse.json(
      {
        message: "Case studies fetched successfully",
        caseStudies: allCaseStudies,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching case studies:", error);
    return NextResponse.json(
      { error: "Failed to fetch case studies" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const {
      title,
      slug,
      description,
      category,
      techStack,
      duration,
      teamSize,
      completionYear,
      status,
      complexity,
      stats,
      overview,
      challenges,
      solutions,
      results,
    } = await request.json();

    if (
      !title ||
      !slug ||
      !description ||
      !category ||
      !techStack ||
      !duration ||
      !teamSize ||
      !completionYear ||
      !status ||
      !complexity ||
      !stats ||
      !overview ||
      !challenges ||
      !solutions ||
      !results
    ) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    const newCaseStudy = await db.insert(caseStudies).values({
      title,
      slug,
      description,
      category,
      techStack,
      duration,
      teamSize,
      completionYear,
      status,
      complexity,
      stats,
      overview,
      challenges,
      solutions,
      results,
    });

    return NextResponse.json(
      { message: "Case study added successfully", caseStudy: newCaseStudy },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error adding case study:", error);
    return NextResponse.json(
      { error: "Failed to add case study" },
      { status: 500 }
    );
  }
}
