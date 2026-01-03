import { pgTable, serial, text, timestamp, jsonb } from "drizzle-orm/pg-core";

export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  projectName: text("project_name").notNull(),
  slug: text("slug").notNull(),
  cardDescription: text("card_description").notNull(),
  category: text("category").notNull(),
  liveUrl: text("live_url"),
  githubUrl: text("github_url"),
  techStack: jsonb("tech_stack").notNull(),
  completionYear: text("completion_year").notNull(),
  duration: text("duration").notNull(),
  complexity: text("complexity").notNull(),
  status: text("status").notNull().default("In Progress"),
  teamSize: text("team_size").notNull().default("1"),
  fullProjectDetails: text("full_project_details").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow().$onUpdate(() => new Date()),
  // updatedAt: timestamp("updated_at").defaultNow()
});

export const caseStudies = pgTable("case_studies", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  slug: text("slug").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(),
  techStack: jsonb("tech_stack").notNull(),
  duration: text("duration").notNull(),
  teamSize: text("team_size").notNull().default("1"),
  completionYear: text("completion_year").notNull(),
  status: text("status").notNull().default("In Progress"),
  complexity: text("complexity").notNull(),
  stats: jsonb("stats").notNull(),
  overview: text("overview").notNull(),
  challenges: text("challenges").notNull(),
  solutions: text("solutions").notNull(),
  results: text("results").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow().$onUpdate(() => new Date()),
});
