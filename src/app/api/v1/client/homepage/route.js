import { db } from "@/db"
import { caseStudies, projects} from "@/db/schema"
import { NextResponse } from "next/server"

export async function GET() {
    try {
        const [project, caseStudy] = await Promise.all([
            db.select({
                projectName: projects.projectName,
                slug: projects.slug,
                cardDescription: projects.cardDescription,
                liveUrl: projects.liveUrl,
                techStack: projects.techStack,
                completionYear: projects.completionYear,
                duration: projects.duration,
                complexity: projects.complexity,
                status: projects.status,
            }).from(projects).limit(4),
            db.select({
                title: caseStudies.title,
                slug: caseStudies.slug,
                description: caseStudies.description,
                techStack: caseStudies.techStack,
                duration: caseStudies.duration,
                teamSize: caseStudies.teamSize,
                completionYear: caseStudies.completionYear,
                stats: caseStudies.stats,
            }).from(caseStudies).limit(4),
        ])

        const responseData = {
            project,
            caseStudy,
        }
        return NextResponse.json(
            responseData,
            { status: 200 }
        )
    } catch (error) {
       console.error("Error fetching homepage data:", error)
       return NextResponse.json(
           { error: "Internal Server Error" },
           { status: 500 }
       ) 
    }   
}