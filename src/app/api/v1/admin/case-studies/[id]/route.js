import { db } from "@/db";
import { caseStudies } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const caseStudy = await db
      .select()
      .from(caseStudies)
      .where(eq(caseStudies.id, Number(id)));

    if (!caseStudy.length) {
      return NextResponse.json(
        { error: "Case study not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(caseStudy[0]);
  } catch (error) {
    console.error("Error fetching case study:", error);
    return NextResponse.json(
      { error: "Failed to fetch case study" },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  try {
    // TODO: Add authentication check here
    const { id } = await params;
    const body = await request.json();
    const { title, content, client, role, year, images } = body;

    const updatedCaseStudy = await db
      .update(caseStudies)
      .set({
        title,
        content,
        client,
        role,
        year,
        images,
        updatedAt: new Date(),
      })
      .where(eq(caseStudies.id, Number(id)))
      .returning();

    if (!updatedCaseStudy.length) {
      return NextResponse.json(
        { error: "Case study not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(updatedCaseStudy[0]);
  } catch (error) {
    console.error("Error updating case study:", error);
    return NextResponse.json(
      { error: "Failed to update case study" },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    // TODO: Add authentication check here
    const { id } = await params;

    const deletedCaseStudy = await db
      .delete(caseStudies)
      .where(eq(caseStudies.id, Number(id)))
      .returning();

    if (!deletedCaseStudy.length) {
      return NextResponse.json(
        { error: "Case study not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: "Case study deleted successfully" });
  } catch (error) {
    console.error("Error deleting case study:", error);
    return NextResponse.json(
      { error: "Failed to delete case study" },
      { status: 500 }
    );
  }
}
