import { db } from "@/db";
import { projects } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const project = await db
      .select()
      .from(projects)
      .where(eq(projects.id, Number(id)));

    if (!project.length) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    return NextResponse.json(project[0]);
  } catch (error) {
    console.error("Error fetching project:", error);
    return NextResponse.json(
      { error: "Failed to fetch project" },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  try {
    // TODO: Add authentication check here
    const { id } = await params;
    const body = await request.json();
    const { title, description, imageUrl, link, tags } = body;

    const updatedProject = await db
      .update(projects)
      .set({
        title,
        description,
        imageUrl,
        link,
        tags,
        updatedAt: new Date(),
      })
      .where(eq(projects.id, Number(id)))
      .returning();

    if (!updatedProject.length) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    return NextResponse.json(updatedProject[0]);
  } catch (error) {
    console.error("Error updating project:", error);
    return NextResponse.json(
      { error: "Failed to update project" },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    // TODO: Add authentication check here
    const { id } = await params;

    const deletedProject = await db
      .delete(projects)
      .where(eq(projects.id, Number(id)))
      .returning();

    if (!deletedProject.length) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Project deleted successfully" });
  } catch (error) {
    console.error("Error deleting project:", error);
    return NextResponse.json(
      { error: "Failed to delete project" },
      { status: 500 }
    );
  }
}
