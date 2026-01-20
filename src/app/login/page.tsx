"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/navbar";

export default function LoginPage() {
    const router = useRouter();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        const result = await signIn("credentials", {
            username,
            password,
            redirect: false,
        });

        if (result?.error) {
            setError("아이디 또는 비밀번호가 일치하지 않습니다.");
            setIsLoading(false);
        } else {
            router.push("/");
            router.refresh();
        }
    };

    return (
        <div className="min-h-screen bg-background text-foreground">
            <Navbar />
            <div className="flex items-center justify-center min-h-[calc(100vh-80px)] pt-20">
                <div className="w-full max-w-md p-8 space-y-6 bg-zinc-900/50 border border-white/10 rounded-2xl backdrop-blur-sm">
                    <div className="text-center space-y-2">
                        <h1 className="text-3xl font-bold">로그인</h1>
                        <p className="text-zinc-400">계정에 로그인하여 프로젝트를 관리하세요.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-zinc-300">아이디</label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                                className="w-full h-12 px-4 bg-zinc-950/50 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500/50"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-zinc-300">비밀번호</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="w-full h-12 px-4 bg-zinc-950/50 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500/50"
                            />
                        </div>

                        {error && <p className="text-red-500 text-sm">{error}</p>}

                        <Button
                            type="submit"
                            disabled={isLoading}
                            variant="gradient"
                            className="w-full h-12 text-lg"
                        >
                            {isLoading ? "로그인 중..." : "로그인"}
                        </Button>
                    </form>

                    <div className="text-center text-sm text-zinc-500">
                        계정이 없으신가요?{" "}
                        <Link href="/signup" className="text-violet-400 hover:text-violet-300">
                            회원가입
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
