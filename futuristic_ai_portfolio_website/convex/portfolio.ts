import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const getProjects = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("projects").collect();
  },
});

export const getFeaturedProjects = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("projects")
      .filter((q) => q.eq(q.field("featured"), true))
      .take(3);
  },
});

export const submitContact = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    message: v.string(),
  },
  handler: async (ctx, args) => {
    await ctx.db.insert("contacts", {
      name: args.name,
      email: args.email,
      message: args.message,
      timestamp: Date.now(),
    });
    return { success: true };
  },
});

export const seedProjects = mutation({
  args: {},
  handler: async (ctx) => {
    // Clear existing projects first
    const existingProjects = await ctx.db.query("projects").collect();
    for (const project of existingProjects) {
      await ctx.db.delete(project._id);
    }

    const projects = [
      {
        title: "CarbonWave – ETL  & Cloud Data Processing",
        description: "Deployed a production-ready EKS cluster with Helm and Jenkins, achieving 50% faster deployments and real-time monitoring.",
        technologies: ["AWS", "Python", "SQL", "React.js", "Power BI"],
        featured: true,
      },
      {
        title: "Kubernetes Cluster with Automated CI/CD",
        description: "Interactive 3D visualization tool using Helm and Prometheus for understanding deep learning architectures and training processes.",
        technologies: ["AWS", "Kubernetes",  "Helm", "Prometheus","Grafana"],
        featured: true,
      },
      {
        title: "DailyNews Analyzer – NLP Powered News",
        description: "Built a React Native app using NLP to classify and cluster live news articles, reducing query time by 40% and enhancing search accuracy.",
        technologies: ["Flask", "React"," Native", "NLP"," Python"],
        featured: true,
      },
    ];

    for (const project of projects) {
      await ctx.db.insert("projects", project);
    }

    return { message: "Projects seeded successfully" };
  },
});
