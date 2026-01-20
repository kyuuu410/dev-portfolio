"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Upload, Plus, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useProjects } from "@/context/project-context";

export default function SubmitPage() {
    const router = useRouter();
    const { addProject } = useProjects();
    const [isLoading, setIsLoading] = useState(false);
    const [tags, setTags] = useState<string[]>([]);
    const [currentTag, setCurrentTag] = useState("");
    const [thumbnailPreview, setThumbnailPreview] = useState("");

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

        const form = e.target as HTMLFormElement;
        const title = (form.elements.namedItem("title") as HTMLInputElement).value;
        const description = (form.elements.namedItem("description") as HTMLTextAreaElement).value;
        const demoUrl = (form.elements.namedItem("demoUrl") as HTMLInputElement).value;
        const repoUrl = (form.elements.namedItem("repoUrl") as HTMLInputElement).value;
        // thumbnailUrl input might be empty if file was uploaded, so prefer thumbnailPreview state

        // Simulate network delay
        setTimeout(() => {
            addProject({
                title,
                description,
                demoUrl,
                repoUrl,
                thumbnail: thumbnailPreview || "from-zinc-700 to-zinc-900", // Use preview (Base64 or URL) or default
                techStack: tags,
            });

            setIsLoading(false);
            alert("프로젝트가 성공적으로 등록되었습니다!");
            router.push("/");
        }, 1000);
    };

    return (
        <div className="min-h-screen bg-background text-foreground selection:bg-zinc-500/30">
            <Navbar />

            <main className="pt-32 pb-20 container mx-auto px-4 max-w-2xl">
                <Link
                    href="/"
                    className="inline-flex items-center text-zinc-400 hover:text-white mb-8 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    갤러리로 돌아가기
                </Link>

                <div className="bg-zinc-900/50 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
                    <div className="mb-8">
                        <h1 className="text-3xl font-heading font-bold mb-2">프로젝트 등록하기</h1>
                        <p className="text-zinc-400">
                            진행 중이거나 완료한 프로젝트를 공유해보세요. 로컬 프로젝트도 등록 가능합니다.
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
                                name="title"
                                required
                                type="text"
                                placeholder="예: 나만의 포트폴리오 사이트"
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
                                name="description"
                                required
                                rows={4}
                                placeholder="프로젝트의 주요 기능과 특징을 설명해주세요."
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
                                    name="demoUrl"
                                    required
                                    type="url"
                                    placeholder="https://... 또는 http://localhost:3000"
                                    className="w-full h-12 px-4 bg-zinc-900/50 border border-white/10 rounded-lg text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-zinc-500/50 focus:border-zinc-500 transition-all"
                                />
                                <p className="text-xs text-zinc-500">
                                    * 로컬 주소(localhost)를 입력하면 본인에게만 보입니다.
                                </p>
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="repoUrl" className="text-sm font-medium text-zinc-300">
                                    GitHub 저장소 URL
                                </label>
                                <input
                                    id="repoUrl"
                                    name="repoUrl"
                                    type="url"
                                    placeholder="https://github.com/username/repo"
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
                                            <div className="w-full h-32 border-2 border-dashed border-zinc-700 rounded-lg flex flex-col items-center justify-center hover:border-zinc-500 hover:bg-zinc-800/50 transition-all">
                                                {thumbnailPreview ? (
                                                    // eslint-disable-next-line @next/next/no-img-element
                                                    <img src={thumbnailPreview} alt="Preview" className="h-full object-contain" />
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
                                            name="thumbnailUrl"
                                            type="url"
                                            placeholder="이미지 URL 입력"
                                            className="flex-1 h-12 px-4 bg-zinc-900/50 border border-white/10 rounded-lg text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-zinc-500/50 focus:border-zinc-500 transition-all"
                                            onChange={(e) => setThumbnailPreview(e.target.value)}
                                        />
                                    </div>
                                    <p className="text-xs text-zinc-500">
                                        * 이미지를 업로드하거나 URL을 입력하세요. 업로드 시 브라우저에 저장됩니다.
                                    </p>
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
                                        등록 중...
                                    </span>
                                ) : (
                                    <span className="flex items-center gap-2">
                                        <Upload className="w-5 h-5" />
                                        프로젝트 등록하기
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
