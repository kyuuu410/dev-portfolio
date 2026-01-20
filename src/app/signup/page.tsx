"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/navbar";

export default function SignupPage() {
    const router = useRouter();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        if (password !== confirmPassword) {
            setError("비밀번호가 일치하지 않습니다.");
            setIsLoading(false);
            return;
        }

        try {
            const res = await fetch("/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || "회원가입 실패");
            }

            alert("회원가입이 완료되었습니다! 로그인해주세요.");
            router.push("/login");
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-background text-foreground">
            <Navbar />
            <div className="flex items-center justify-center min-h-[calc(100vh-80px)] pt-20">
                <div className="w-full max-w-md p-8 space-y-6 bg-zinc-900/50 border border-white/10 rounded-2xl backdrop-blur-sm">
                    <div className="text-center space-y-2">
                        <h1 className="text-3xl font-bold">회원가입</h1>
                        <p className="text-zinc-400">새로운 계정을 만들고 시작하세요.</p>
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
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-zinc-300">비밀번호 확인</label>
                            <input
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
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
                            {isLoading ? "가입 중..." : "회원가입"}
                        </Button>
                    </form>

                    <div className="text-center text-sm text-zinc-500">
                        이미 계정이 있으신가요?{" "}
                        <Link href="/login" className="text-violet-400 hover:text-violet-300">
                            로그인
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
