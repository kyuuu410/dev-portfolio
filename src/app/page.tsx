"use client";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/features/project/components/project-card";
import { useProjects } from "@/context/project-context";
import { Search, Filter, Sparkles } from "lucide-react";

export default function Home() {
  const { projects } = useProjects();

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-zinc-500/30">
      <Navbar />

      <main className="pt-24 pb-20">
        {/* ... Hero Section ... */}
        <section className="container mx-auto px-4 mb-16">
          <div className="max-w-3xl mx-auto text-center mb-10">
            {/* Background Effects - Subtle White Glows */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-zinc-500/5 rounded-full blur-[120px] -z-10" />

            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4 leading-tight">
              동료들의 코드를 탐험하고, <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-zinc-200 via-zinc-400 to-zinc-600">
                함께 성장하는 개발자 커뮤니티
              </span>
            </h1>
            <p className="text-zinc-400 text-lg">
              검증된 프로젝트를 확인하고, 코드 리뷰를 주고받으며 실력을 키워보세요.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative mb-8">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search className="w-5 h-5 text-zinc-500" />
            </div>
            <input
              type="text"
              placeholder="관심 있는 기술 스택이나 프로젝트를 검색해보세요 (예: Next.js, AI, 쇼핑몰)"
              className="w-full h-14 pl-12 pr-4 bg-zinc-900/50 border border-white/10 rounded-2xl text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-500/20 focus:border-zinc-500/20 transition-all shadow-xl backdrop-blur-sm"
            />
            <div className="absolute inset-y-0 right-2 flex items-center">
              <Button size="sm" variant="ghost" className="text-slate-400 hover:text-white">
                <Filter className="w-4 h-4 mr-2" /> 필터
              </Button>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap justify-center gap-2">
            {["🔥 인기 프로젝트", "React", "Next.js", "TypeScript", "AI", "Web3", "디자인 시스템"].map((tag) => (
              <button
                key={tag}
                className="px-4 py-1.5 rounded-full text-sm font-medium bg-white/5 border border-white/5 text-slate-300 hover:bg-white/10 hover:text-white hover:border-white/10 transition-all"
              >
                {tag}
              </button>
            ))}
          </div>
        </section>

        {/* Project Gallery Grid */}
        <section className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-yellow-400" />
              지금 뜨는 프로젝트
            </h2>
            <Button variant="ghost" className="text-slate-400 hover:text-white">
              전체 보기
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
