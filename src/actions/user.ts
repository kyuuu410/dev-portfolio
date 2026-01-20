"use server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { Project } from "@/lib/mock-projects";

// Helper to map project (duplicate from project.ts, should refactor later)
const mapProject = (p: any): Project => ({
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
});

import { authOptions } from "@/lib/auth";

export async function getMyProfile() {
    const session = await getServerSession(authOptions);

    if (!session || !session.user?.email) { // NextAuth uses email as default identifier, but we used username. 
        // Wait, our NextAuth config uses 'name' for username. Let's check route.ts
        // In route.ts: session.user.name = token.name;
        // So we should rely on session.user.name
    }

    if (!session?.user?.name) {
        return null;
    }

    try {
        const user = await prisma.user.findUnique({
            where: { username: session.user.name },
            include: {
                projects: {
                    include: {
                        user: true,
                        likes: true,
                        comments: true,
                    },
                    orderBy: { createdAt: "desc" },
                },
            },
        });

        if (!user) return null;

        return {
            ...user,
            projects: user.projects.map(mapProject),
        };
    } catch (error) {
        console.error("Failed to fetch profile:", error);
        return null;
    }
}

import { writeFile } from "fs/promises";
import { join } from "path";

export async function updateProfileAction(formData: FormData) {
    const session = await getServerSession(authOptions);

    if (!session?.user?.name) {
        return { success: false, error: "Unauthorized" };
    }

    const bio = formData.get("bio") as string;
    const file = formData.get("avatar") as File | null;

    let avatarUrl = undefined;

    if (file && file.size > 0) {
        try {
            const bytes = await file.arrayBuffer();
            const buffer = Buffer.from(bytes);

            // Create unique filename
            const filename = `${Date.now()}-${file.name.replace(/\s/g, "-")}`;
            const path = join(process.cwd(), "public", "uploads", "avatars", filename);

            // Write file
            await writeFile(path, buffer);
            avatarUrl = `/uploads/avatars/${filename}`;
        } catch (error) {
            console.error("Failed to upload file:", error);
            return { success: false, error: "Failed to upload file" };
        }
    }

    try {
        await prisma.user.update({
            where: { username: session.user.name },
            data: {
                bio: bio,
                ...(avatarUrl && { avatar: avatarUrl }),
            },
        });
        return { success: true };
    } catch (error) {
        console.error("Failed to update profile:", error);
        return { success: false, error: "Failed to update profile" };
    }
}
