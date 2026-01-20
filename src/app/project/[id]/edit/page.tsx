"use client";

import { useState, useEffect } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Save, Plus, X, Upload } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useProjects } from "@/context/project-context";

export default function EditProjectPage({ params }: { params: { id: string } }) {
    const router = useRouter();
    const { getProject, updateProject } = useProjects();
    const [isLoading, setIsLoading] = useState(false);

    // Form States
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [demoUrl, setDemoUrl] = useState("");
    const [repoUrl, setRepoUrl] = useState("");
    const [thumbnailPreview, setThumbnailPreview] = useState("");
    const [tags, setTags] = useState<string[]>([]);
    const [currentTag, setCurrentTag] = useState("");

    // Load existing data
    useEffect(() => {
        const project = getProject(params.id);
        if (project) {
            setTitle(project.title);
            setDescription(project.description);
            setDemoUrl(project.demoUrl || "");
            setRepoUrl(project.repoUrl || "");
            setThumbnailPreview(project.thumbnail || "");
            setTags(project.techStack);
        } else {
            alert("프로젝트를 찾을 수 없습니다.");
            router.push("/");
        }
    }, [params.id, getProject, router]);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setThumbnailPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleAddTag = () => {
        if (currentTag && !tags.includes(currentTag)) {
            setTags([...tags, currentTag]);
            setCurrentTag("");
        }
    };

    const handleRemoveTag = (tagToRemove: string) => {
        setTags(tags.filter((tag) => tag !== tagToRemove));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate network delay
        setTimeout(() => {
            updateProject(params.id, {
                title,
                description,
                demoUrl,
                repoUrl,
                thumbnail: thumbnailPreview,
                techStack: tags,
            });

            setIsLoading(false);
            alert("프로젝트가 수정되었습니다!");
            router.push(`/project/${params.id}`);
        }, 500);
    };

    return (
        <div className="min-h-screen bg-background text-foreground selection:bg-zinc-500/30">
            <Navbar />

            <main className="pt-32 pb-20 container mx-auto px-4 max-w-2xl">
                <Link
                    href={`/project/${params.id}`}
                    className="inline-flex items-center text-zinc-400 hover:text-white mb-8 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    프로젝트로 돌아가기
                </Link>

                <div className="bg-zinc-900/50 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
                    <div className="mb-8">
                        <h1 className="text-3xl font-heading font-bold mb-2">프로젝트 수정하기</h1>
                        <p className="text-zinc-400">
                            프로젝트 정보를 최신 상태로 업데이트하세요.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Project Title */}
                        <div className="space-y-2">
                            <label htmlFor="title" className="text-sm font-medium text-zinc-300">
                                프로젝트 이름 <span className="text-red-500">*</span>
                            </label>
                            <input
                                id="title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                                type="text"
                                className="w-full h-12 px-4 bg-zinc-950/50 border border-white/10 rounded-lg text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-zinc-500/50 focus:border-zinc-500 transition-all"
                            />
                        </div>

                        {/* Description */}
                        <div className="space-y-2">
                            <label htmlFor="description" className="text-sm font-medium text-zinc-300">
                                프로젝트 설명 <span className="text-red-500">*</span>
                            </label>
                            <textarea
                                id="description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                required
                                rows={4}
                                className="w-full p-4 bg-zinc-900/50 border border-white/10 rounded-lg text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-zinc-500/50 focus:border-zinc-500 transition-all resize-none"
                            />
                        </div>

                        {/* URLs */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label htmlFor="demoUrl" className="text-sm font-medium text-zinc-300">
                                    데모 URL <span className="text-red-500">*</span>
                                </label>
                                <input
                                    id="demoUrl"
                                    value={demoUrl}
                                    onChange={(e) => setDemoUrl(e.target.value)}
                                    required
                                    type="url"
                                    className="w-full h-12 px-4 bg-zinc-900/50 border border-white/10 rounded-lg text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-zinc-500/50 focus:border-zinc-500 transition-all"
                                />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="repoUrl" className="text-sm font-medium text-zinc-300">
                                    GitHub 저장소 URL
                                </label>
                                <input
                                    id="repoUrl"
                                    value={repoUrl}
                                    onChange={(e) => setRepoUrl(e.target.value)}
                                    type="url"
                                    className="w-full h-12 px-4 bg-zinc-900/50 border border-white/10 rounded-lg text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-zinc-500/50 focus:border-zinc-500 transition-all"
                                />
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <label className="text-sm font-medium text-zinc-300">
                                    썸네일 이미지 (선택)
                                </label>
                                <div className="flex flex-col gap-4">
                                    <div className="flex items-center gap-4">
                                        <label className="flex-1 cursor-pointer">
                                            <div className="w-full h-32 border-2 border-dashed border-zinc-700 rounded-lg flex flex-col items-center justify-center hover:border-zinc-500 hover:bg-zinc-800/50 transition-all overflow-hidden relative">
                                                {thumbnailPreview ? (
                                                    // eslint-disable-next-line @next/next/no-img-element
                                                    <img src={thumbnailPreview} alt="Preview" className="h-full w-full object-contain" />
                                                ) : (
                                                    <>
                                                        <Upload className="w-6 h-6 text-zinc-500 mb-2" />
                                                        <span className="text-sm text-zinc-500">클릭하여 이미지 업로드</span>
                                                    </>
                                                )}
                                            </div>
                                            <input
                                                type="file"
                                                accept="image/*"
                                                className="hidden"
                                                onChange={handleImageUpload}
                                            />
                                        </label>
                                        <div className="text-zinc-500 text-sm">또는</div>
                                        <input
                                            value={thumbnailPreview}
                                            onChange={(e) => setThumbnailPreview(e.target.value)}
                                            type="url"
                                            placeholder="이미지 URL 입력"
                                            className="flex-1 h-12 px-4 bg-zinc-900/50 border border-white/10 rounded-lg text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-zinc-500/50 focus:border-zinc-500 transition-all"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Tech Stack */}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-zinc-300">
                                기술 스택
                            </label>
                            <div className="flex gap-2 mb-2">
                                <input
                                    type="text"
                                    value={currentTag}
                                    onChange={(e) => setCurrentTag(e.target.value)}
                                    onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), handleAddTag())}
                                    placeholder="기술 태그 입력 (Enter로 추가)"
                                    className="flex-1 h-12 px-4 bg-zinc-900/50 border border-white/10 rounded-lg text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-zinc-500/50 focus:border-zinc-500 transition-all"
                                />
                                <Button
                                    type="button"
                                    onClick={handleAddTag}
                                    variant="outline"
                                    className="h-12 px-6 border-white/10 hover:bg-white/5"
                                >
                                    <Plus className="w-4 h-4" />
                                </Button>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-zinc-800 text-zinc-200 border border-zinc-700"
                                    >
                                        {tag}
                                        <button
                                            type="button"
                                            onClick={() => handleRemoveTag(tag)}
                                            className="ml-2 hover:text-white"
                                        >
                                            <X className="w-3 h-3" />
                                        </button>
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="pt-4">
                            <Button
                                type="submit"
                                disabled={isLoading}
                                variant="gradient"
                                className="w-full h-14 text-lg font-semibold"
                            >
                                {isLoading ? (
                                    <span className="flex items-center gap-2">
                                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        저장 중...
                                    </span>
                                ) : (
                                    <span className="flex items-center gap-2">
                                        <Save className="w-5 h-5" />
                                        수정사항 저장하기
                                    </span>
                                )}
                            </Button>
                        </div>
                    </form>
                </div>
            </main>

            <Footer />
        </div>
    );
}
