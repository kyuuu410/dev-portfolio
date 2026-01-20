"use client";

import { GlassCard } from "@/components/ui/glass-card";
import { Badge } from "@/components/ui/badge";
import { Eye, MessageSquare } from "lucide-react";
import Link from "next/link";
import { Project } from "@/lib/mock-projects";
import { LikeButton } from "./like-button";

interface ProjectCardProps {
    project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
    return (
        <Link href={`/project/${project.id}`}>
            <GlassCard hoverEffect className="h-full flex flex-col group cursor-pointer">
                {/* Thumbnail Placeholder */}
                <div className="h-40 w-full rounded-t-xl relative overflow-hidden bg-zinc-800">
                    {(project.thumbnail?.startsWith("http") || project.thumbnail?.startsWith("data:")) ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                            src={project.thumbnail}
                            alt={project.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                    ) : (
                        <div className={`w-full h-full bg-gradient-to-br ${project.thumbnail || "from-zinc-700 to-zinc-900"}`} />
                    )}
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                </div>

                <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-start justify-between mb-2">
                        <h3 className="font-bold text-lg text-white group-hover:text-violet-400 transition-colors line-clamp-1">
                            {project.title}
                        </h3>
                    </div>

                    <p className="text-slate-400 text-sm mb-4 line-clamp-2 flex-1">
                        {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                        {project.techStack.slice(0, 3).map((tech) => (
                            <Badge key={tech} variant="tech" className="text-[10px] px-2 py-0.5">
                                {tech}
                            </Badge>
                        ))}
                        {project.techStack.length > 3 && (
                            <Badge variant="tech" className="text-[10px] px-2 py-0.5">
                                +{project.techStack.length - 3}
                            </Badge>
                        )}
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-500 border-t border-white/5 pt-3 mt-auto">
                        <span className="font-medium text-slate-400">{project.author.name}</span>
                        <div className="flex items-center gap-3">
                            <LikeButton
                                projectId={project.id}
                                initialLikes={project.likes}
                                initialIsLiked={project.isLiked || false}
                                className="text-xs"
                            />
                            <div className="flex items-center gap-1">
                                <MessageSquare className="w-3 h-3" /> {project.comments}
                            </div>
                            <div className="flex items-center gap-1">
                                <Eye className="w-3 h-3" /> {project.views}
                            </div>
                        </div>
                    </div>
                </div>
            </GlassCard>
        </Link>
    );
}
