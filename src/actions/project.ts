"use server";

import { prisma } from "@/lib/prisma";
import { Project } from "@/lib/mock-projects";
import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";

// Map Prisma result to our Project interface
const mapProject = (p: any, currentUserId?: string): Project => ({
    id: p.id,
    title: p.title,
    description: p.description,
    author: {
        name: p.user?.username || "Guest",
        avatar: p.user?.avatar || "",
    },
    thumbnail: p.thumbnail || "from-zinc-700 to-zinc-900",
    techStack: p.techStack as string[],
    likes: p.likes.length,
    comments: p.comments.length,
    views: p.views,
    demoUrl: p.demoUrl || undefined,
    repoUrl: p.repoUrl || undefined,
    isLiked: currentUserId ? p.likes.some((like: any) => like.userId === currentUserId) : false,
});

export async function getProjectsAction() {
    try {
        const session = await getServerSession(authOptions);
        let currentUserId = undefined;

        if (session?.user?.name) {
            const user = await prisma.user.findUnique({ where: { username: session.user.name } });
            currentUserId = user?.id;
        }

        const projects = await prisma.project.findMany({
            include: {
                user: true,
                likes: true,
                comments: true,
            },
            orderBy: { createdAt: "desc" },
        });
        return projects.map(p => mapProject(p, currentUserId));
    } catch (error) {
        console.error("Failed to fetch projects:", error);
        return [];
    }
}

export async function getProjectAction(id: string) {
    try {
        const session = await getServerSession(authOptions);
        let currentUserId = undefined;

        if (session?.user?.name) {
            const user = await prisma.user.findUnique({ where: { username: session.user.name } });
            currentUserId = user?.id;
        }

        const project = await prisma.project.findUnique({
            where: { id },
            include: {
                user: true,
                likes: true,
                comments: true,
            },
        });
        return project ? mapProject(project, currentUserId) : null;
    } catch (error) {
        console.error("Failed to fetch project:", error);
        return null;
    }
}

export async function createProjectAction(data: {
    title: string;
    description: string;
    demoUrl?: string;
    repoUrl?: string;
    thumbnail?: string;
    techStack: string[];
}) {
    try {
        const session = await getServerSession(authOptions);

        if (!session?.user?.name) {
            return { success: false, error: "Unauthorized" };
        }

        const user = await prisma.user.findUnique({
            where: { username: session.user.name },
        });

        if (!user) {
            return { success: false, error: "User not found" };
        }

        const project = await prisma.project.create({
            data: {
                title: data.title,
                description: data.description,
                demoUrl: data.demoUrl,
                repoUrl: data.repoUrl,
                thumbnail: data.thumbnail,
                techStack: data.techStack,
                userId: user.id,
            },
            include: {
                user: true,
                likes: true,
                comments: true,
            },
        });
        return { success: true, project: mapProject(project) };
    } catch (error) {
        console.error("Failed to create project:", error);
        return { success: false, error: "Failed to create project" };
    }
}

export async function updateProjectAction(id: string, data: Partial<Project>) {
    try {
        const project = await prisma.project.update({
            where: { id },
            data: {
                title: data.title,
                description: data.description,
                demoUrl: data.demoUrl,
                repoUrl: data.repoUrl,
                thumbnail: data.thumbnail,
                techStack: data.techStack,
            },
            include: {
                user: true,
                likes: true,
                comments: true,
            },
        });
        return { success: true, project: mapProject(project) };
    } catch (error) {
        console.error("Failed to update project:", error);
        return { success: false, error: "Failed to update project" };
    }
}
