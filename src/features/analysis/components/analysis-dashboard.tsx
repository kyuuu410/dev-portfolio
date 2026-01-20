"use client";

import { GlassCard } from "@/components/ui/glass-card";
import { Badge } from "@/components/ui/badge";
import { MOCK_ANALYSIS } from "@/lib/mock-data";
import { CheckCircle2, AlertCircle, Zap, Search, MousePointerClick, Shield } from "lucide-react";
import { cn } from "@/lib/utils";

export function AnalysisDashboard() {
    const { overallScore, metrics, aiSummary, codeQuality, techStack } = MOCK_ANALYSIS;

    return (
        <div className="space-y-6 h-full overflow-y-auto p-1 pr-2 custom-scrollbar">
            {/* Overall Score Card */}
            <GlassCard className="p-6 flex items-center justify-between bg-gradient-to-br from-violet-500/10 to-indigo-500/10 border-violet-500/20">
                <div>
                    <h3 className="text-lg font-heading font-semibold text-white mb-1">Overall Quality Score</h3>
                    <p className="text-sm text-slate-400">Based on static analysis & AI review</p>
                </div>
                <div className="relative w-20 h-20 flex items-center justify-center">
                    {/* Simple SVG Circle for Score */}
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                        <path
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            fill="none"
                            stroke="#1e293b"
                            strokeWidth="3"
                        />
                        <path
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                            fill="none"
                            stroke="#8b5cf6"
                            strokeWidth="3"
                            strokeDasharray={`${overallScore}, 100`}
                            className="animate-[spin_1s_ease-out_reverse]"
                        />
                    </svg>
                    <span className="absolute text-xl font-bold text-white">{overallScore}</span>
                </div>
            </GlassCard>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2">
                {techStack.map((tech) => (
                    <Badge key={tech} variant="tech" className="px-3 py-1">
                        {tech}
                    </Badge>
                ))}
            </div>

            {/* AI Summary */}
            <GlassCard className="p-6">
                <div className="flex items-center gap-2 mb-4">
                    <div className="w-6 h-6 rounded bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center">
                        <span className="text-xs font-bold text-white">AI</span>
                    </div>
                    <h3 className="font-semibold text-white">AI Architect Review</h3>
                </div>
                <div className="text-slate-300 text-sm leading-relaxed space-y-2 whitespace-pre-line">
                    {aiSummary}
                </div>
            </GlassCard>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 gap-4">
                <MetricCard
                    icon={<Zap className="w-4 h-4 text-yellow-400" />}
                    label="Performance"
                    score={metrics.performance.score}
                />
                <MetricCard
                    icon={<MousePointerClick className="w-4 h-4 text-green-400" />}
                    label="Accessibility"
                    score={metrics.accessibility.score}
                />
                <MetricCard
                    icon={<Shield className="w-4 h-4 text-blue-400" />}
                    label="Best Practices"
                    score={metrics.bestPractices.score}
                />
                <MetricCard
                    icon={<Search className="w-4 h-4 text-purple-400" />}
                    label="SEO"
                    score={metrics.seo.score}
                />
            </div>

            {/* Code Quality Stats */}
            <GlassCard className="p-6">
                <h3 className="font-semibold text-white mb-4">SonarQube Metrics</h3>
                <div className="grid grid-cols-4 gap-2 text-center">
                    <QualityStat label="Bugs" value={codeQuality.bugs} color="text-red-400" />
                    <QualityStat label="Vulns" value={codeQuality.vulnerabilities} color="text-orange-400" />
                    <QualityStat label="Smells" value={codeQuality.codeSmells} color="text-yellow-400" />
                    <QualityStat label="Coverage" value={`${codeQuality.coverage}%`} color="text-green-400" />
                </div>
            </GlassCard>
        </div>
    );
}

function MetricCard({ icon, label, score }: { icon: React.ReactNode, label: string, score: number }) {
    return (
        <div className="bg-slate-900/50 rounded-lg p-3 border border-white/5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-400 text-xs font-medium">
                    {icon}
                    {label}
                </div>
                <span className={cn(
                    "text-sm font-bold",
                    score >= 90 ? "text-green-400" : score >= 70 ? "text-yellow-400" : "text-red-400"
                )}>
                    {score}
                </span>
            </div>
            <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                <div
                    className={cn("h-full rounded-full transition-all duration-1000",
                        score >= 90 ? "bg-green-500" : score >= 70 ? "bg-yellow-500" : "bg-red-500"
                    )}
                    style={{ width: `${score}%` }}
                />
            </div>
        </div>
    );
}

function QualityStat({ label, value, color }: { label: string, value: string | number, color: string }) {
    return (
        <div className="flex flex-col items-center p-2 rounded bg-slate-900/30">
            <span className={cn("text-lg font-bold font-mono", color)}>{value}</span>
            <span className="text-[10px] text-slate-500 uppercase tracking-wider">{label}</span>
        </div>
    );
}
