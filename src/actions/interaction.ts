"use server";

import { prisma } from "@/lib/prisma";
import { authOptions } from "@/lib/auth";
import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";

export async function toggleLikeAction(projectId: string) {
    const session = await getServerSession(authOptions);

    if (!session?.user?.name) {
        return { success: false, error: "Unauthorized" };
    }

    try {
        const user = await prisma.user.findUnique({
            where: { username: session.user.name },
        });

        if (!user) return { success: false, error: "User not found" };

        const existingLike = await prisma.like.findUnique({
            where: {
                projectId_userId: {
                    projectId,
                    userId: user.id,
                },
            },
        });

        if (existingLike) {
            await prisma.like.delete({
                where: {
                    projectId_userId: {
                        projectId,
                        userId: user.id,
                    },
                },
            });
        } else {
            await prisma.like.create({
                data: {
                    projectId,
                    userId: user.id,
                },
            });
        }

        revalidatePath(`/project/${projectId}`);
        revalidatePath("/");

        return { success: true, isLiked: !existingLike };
    } catch (error) {
        console.error("Failed to toggle like:", error);
        return { success: false, error: "Failed to toggle like" };
    }
}

export async function addCommentAction(projectId: string, content: string) {
    const session = await getServerSession(authOptions);

    if (!session?.user?.name) {
        return { success: false, error: "Unauthorized" };
    }

    if (!content.trim()) {
        return { success: false, error: "Content is required" };
    }

    try {
        const user = await prisma.user.findUnique({
            where: { username: session.user.name },
        });

        if (!user) return { success: false, error: "User not found" };

        const comment = await prisma.comment.create({
            data: {
                content,
                projectId,
                userId: user.id,
            },
            include: {
                user: true,
            },
        });

        revalidatePath(`/project/${projectId}`);

        return { success: true, comment };
    } catch (error) {
        console.error("Failed to add comment:", error);
        return { success: false, error: "Failed to add comment" };
    }
}

export async function deleteCommentAction(commentId: string) {
    const session = await getServerSession(authOptions);

    if (!session?.user?.name) {
        return { success: false, error: "Unauthorized" };
    }

    try {
        const user = await prisma.user.findUnique({
            where: { username: session.user.name },
        });

        if (!user) return { success: false, error: "User not found" };

        const comment = await prisma.comment.findUnique({
            where: { id: commentId },
        });

        if (!comment) return { success: false, error: "Comment not found" };

        if (comment.userId !== user.id) {
            return { success: false, error: "Unauthorized" };
        }

        await prisma.comment.delete({
            where: { id: commentId },
        });

        revalidatePath(`/project/${comment.projectId}`);

        return { success: true };
    } catch (error) {
        console.error("Failed to delete comment:", error);
        return { success: false, error: "Failed to delete comment" };
    }
}
