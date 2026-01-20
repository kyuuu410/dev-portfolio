"use client";

import * as AvatarPrimitive from "@radix-ui/react-avatar";
import { cn } from "@/lib/utils";
import { ThumbsUp, MessageSquare } from "lucide-react";

interface CommentItemProps {
    author: string;
    avatarUrl?: string;
    content: string;
    timestamp: string;
    likes: number;
    replies: number;
    isPro?: boolean;
}

export function CommentItem({ author, avatarUrl, content, timestamp, likes, replies, isPro }: CommentItemProps) {
    return (
        <div className="flex gap-3 p-4 border-b border-white/5 hover:bg-white/5 transition-colors group">
            <AvatarPrimitive.Root className="relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full border border-white/10">
                <AvatarPrimitive.Image className="aspect-square h-full w-full object-cover" src={avatarUrl} alt={author} />
                <AvatarPrimitive.Fallback className="flex h-full w-full items-center justify-center rounded-full bg-slate-800 text-xs font-bold text-slate-400">
                    {author.substring(0, 2).toUpperCase()}
                </AvatarPrimitive.Fallback>
            </AvatarPrimitive.Root>

            <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-white">{author}</span>
                    {isPro && (
                        <span className="px-1.5 py-0.5 rounded bg-violet-500/20 border border-violet-500/50 text-[10px] font-bold text-violet-300">
                            PRO
                        </span>
                    )}
                    <span className="text-xs text-slate-500">{timestamp}</span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{content}</p>

                <div className="flex items-center gap-4 mt-2">
                    <button className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-violet-400 transition-colors">
                        <ThumbsUp className="w-3 h-3" />
                        <span>{likes}</span>
                    </button>
                    <button className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-white transition-colors">
                        <MessageSquare className="w-3 h-3" />
                        <span>Reply</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
