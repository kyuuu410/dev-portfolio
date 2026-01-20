"use client";

import { Navbar } from "@/components/layout/navbar";
import { SecureIframe } from "@/features/project/components/secure-iframe";
import { AnalysisDashboard } from "@/features/analysis/components/analysis-dashboard";
import { CommentSection } from "@/features/community/components/comment-section";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Share2, Github, MessageSquare, FileText, BarChart2, Settings } from "lucide-react";
import Link from "next/link";
import * as Tabs from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils";
import { useProjects } from "@/context/project-context";
import { useState, useEffect } from "react";
import { Project } from "@/lib/mock-projects";
import { LikeButton } from "@/features/project/components/like-button";

export default function ProjectPage({ params }: { params: { id: string } }) {
    const { getProject } = useProjects();
    const [project, setProject] = useState<Project | undefined>(undefined);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const foundProject = getProject(params.id);
        setProject(foundProject);
        setIsLoading(false);
    }, [params.id, getProject]);

    if (isLoading) {
        return <div className="h-screen bg-background flex items-center justify-center text-white">Loading...</div>;
    }

    if (!project) {
        return (
            <div className="h-screen bg-background flex flex-col items-center justify-center text-white gap-4">
                <h1 className="text-2xl font-bold">프로젝트를 찾을 수 없습니다.</h1>
                <Link href="/">
                    <Button variant="outline">갤러리로 돌아가기</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="h-screen bg-slate-950 text-white flex flex-col overflow-hidden">
            <Navbar />

            <main className="flex-1 flex flex-col md:flex-row pt-[72px] h-full">
                {/* Left Panel: Iframe (65%) */}
                <div className="flex-1 md:flex-[1.8] bg-slate-900/50 relative flex flex-col border-r border-white/5">
                    <div className="h-12 border-b border-white/5 flex items-center justify-between px-4 bg-slate-950">
                        <Link href="/" className="text-slate-400 hover:text-white flex items-center gap-2 text-sm transition-colors">
                            <ArrowLeft className="w-4 h-4" /> 갤러리로 돌아가기
                        </Link>
                        <div className="flex items-center gap-2">
                            <Button
                                variant="ghost"
                                size="sm"
                                className="text-slate-400 hover:text-white gap-2"
                                onClick={() => project.repoUrl && window.open(project.repoUrl, "_blank")}
                            >
                                <Github className="w-4 h-4" /> 저장소
                            </Button>
                            <LikeButton
                                projectId={project.id}
                                initialLikes={project.likes}
                                initialIsLiked={project.isLiked || false}
                                className="text-slate-400 hover:text-white gap-2 px-3 py-1.5 rounded-md hover:bg-white/5"
                            />
                            <Button
                                variant="ghost"
                                size="sm"
                                className="text-slate-400 hover:text-white gap-2"
                                onClick={() => {
                                    navigator.clipboard.writeText(window.location.href);
                                    alert("링크가 복사되었습니다!");
                                }}
                            >
                                <Share2 className="w-4 h-4" /> 공유하기
                            </Button>
                            <Link href={`/project/${params.id}/edit`}>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="text-slate-400 hover:text-white gap-2"
                                >
                                    <Settings className="w-4 h-4" /> 수정하기
                                </Button>
                            </Link>
                        </div>
                    </div>

                    <div className="flex-1 p-4 overflow-hidden">
                        <SecureIframe
                            src={project.demoUrl || "https://nextjs.org"}
                            title={project.title}
                            className="shadow-2xl"
                        />
                    </div>
                </div>

                {/* Right Panel: Community & Info (35%) */}
                <div className="w-full md:w-[400px] lg:w-[450px] bg-slate-950 border-l border-white/5 flex flex-col">
                    <Tabs.Root defaultValue="community" className="flex-1 flex flex-col">
                        <div className="h-12 border-b border-white/5 flex items-center px-2 bg-slate-950">
                            <Tabs.List className="flex gap-1 w-full">
                                <TabTrigger value="community" icon={<MessageSquare className="w-4 h-4" />}>
                                    커뮤니티
                                </TabTrigger>
                                <TabTrigger value="readme" icon={<FileText className="w-4 h-4" />}>
                                    문서
                                </TabTrigger>
                                <TabTrigger value="analysis" icon={<BarChart2 className="w-4 h-4" />}>
                                    분석
                                </TabTrigger>
                            </Tabs.List>
                        </div>

                        <Tabs.Content value="community" className="flex-1 overflow-hidden outline-none">
                            <CommentSection />
                        </Tabs.Content>

                        <Tabs.Content value="readme" className="flex-1 overflow-y-auto p-6 outline-none custom-scrollbar">
                            <div className="prose prose-invert prose-sm max-w-none">
                                <h1>{project.title}</h1>
                                <p>{project.description}</p>
                                <h3>기술 스택</h3>
                                <div className="flex flex-wrap gap-2 not-prose">
                                    {project.techStack.map((tech) => (
                                        <span key={tech} className="px-2 py-1 rounded-md bg-white/10 text-xs font-medium text-slate-300">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </Tabs.Content>

                        <Tabs.Content value="analysis" className="flex-1 overflow-hidden p-4 outline-none">
                            <div className="mb-4 p-3 rounded-lg bg-violet-500/10 border border-violet-500/20 text-xs text-violet-300 flex items-center gap-2">
                                <span className="font-bold">PRO 기능</span>
                                AI 분석 리포트는 프리미엄 멤버에게만 제공됩니다.
                            </div>
                            <AnalysisDashboard />
                        </Tabs.Content>
                    </Tabs.Root>
                </div>
            </main>
        </div>
    );
}

function TabTrigger({ value, children, icon }: { value: string, children: React.ReactNode, icon: React.ReactNode }) {
    return (
        <Tabs.Trigger
            value={value}
            className={cn(
                "flex-1 flex items-center justify-center gap-2 py-1.5 text-sm font-medium rounded-md transition-all",
                "text-slate-400 hover:text-white hover:bg-white/5",
                "data-[state=active]:bg-white/10 data-[state=active]:text-white data-[state=active]:shadow-sm"
            )}
        >
            {icon}
            {children}
        </Tabs.Trigger>
    );
}
