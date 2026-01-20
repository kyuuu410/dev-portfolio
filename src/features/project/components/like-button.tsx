"use client";

import { useState } from "react";
import { ThumbsUp } from "lucide-react";
import { toggleLikeAction } from "@/actions/interaction";
import { cn } from "@/lib/utils";

interface LikeButtonProps {
    projectId: string;
    initialLikes: number;
    initialIsLiked: boolean;
    className?: string;
    showCount?: boolean;
}

export function LikeButton({
    projectId,
    initialLikes,
    initialIsLiked,
    className,
    showCount = true
}: LikeButtonProps) {
    const [likes, setLikes] = useState(initialLikes);
    const [isLiked, setIsLiked] = useState(initialIsLiked);
    const [isLiking, setIsLiking] = useState(false);

    const handleLike = async (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        if (isLiking) return;

        const previousLikes = likes;
        const previousIsLiked = isLiked;

        setLikes(prev => isLiked ? prev - 1 : prev + 1);
        setIsLiked(prev => !prev);
        setIsLiking(true);

        const result = await toggleLikeAction(projectId);

        if (!result.success) {
            setLikes(previousLikes);
            setIsLiked(previousIsLiked);
            if (result.error === "Unauthorized") {
                alert("로그인이 필요합니다.");
            }
        }
        setIsLiking(false);
    };

    return (
        <button
            onClick={handleLike}
            className={cn(
                "flex items-center gap-1 transition-colors",
                isLiked ? "text-pink-500" : "text-slate-500 hover:text-pink-500",
                className
            )}
        >
            <ThumbsUp className={cn("w-4 h-4", isLiked && "fill-current")} />
            {showCount && <span>{likes}</span>}
        </button>
    );
}
