"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Menu, X, User as UserIcon, LogOut } from "lucide-react";
import { useState, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";

export function Navbar() {
    const { data: session } = useSession();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                isScrolled
                    ? "bg-slate-950/80 backdrop-blur-md border-b border-white/5 py-4"
                    : "bg-transparent py-6"
            )}
        >
            <div className="container mx-auto px-4 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center text-white font-bold text-xl border border-zinc-700">
                        D
                    </div>
                    <span className="font-heading font-bold text-xl text-white tracking-tight">
                        DevPortfolio
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    <Link
                        href="#features"
                        className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
                    >
                        기능
                    </Link>
                    <Link
                        href="#showcase"
                        className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
                    >
                        갤러리
                    </Link>
                    <Link
                        href="#pricing"
                        className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
                    >
                        요금제
                    </Link>
                </nav>

                <div className="hidden md:flex items-center gap-4">
                    {session ? (
                        <>
                            <Link href="/profile" className="flex items-center gap-2 text-sm text-zinc-300 hover:text-white transition-colors">
                                <UserIcon className="w-4 h-4" />
                                <span>{session.user?.name}님</span>
                            </Link>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => signOut()}
                                className="text-zinc-400 hover:text-white"
                            >
                                <LogOut className="w-4 h-4 mr-2" />
                                로그아웃
                            </Button>
                            <Link href="/submit">
                                <Button variant="gradient">프로젝트 등록</Button>
                            </Link>
                        </>
                    ) : (
                        <>
                            <Link href="/login">
                                <Button variant="ghost" className="text-zinc-400 hover:text-white">
                                    로그인
                                </Button>
                            </Link>
                            <Link href="/signup">
                                <Button variant="gradient">회원가입</Button>
                            </Link>
                        </>
                    )}
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Nav */}
            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 right-0 bg-slate-950 border-b border-white/10 p-4 flex flex-col gap-4 shadow-2xl">
                    <Link
                        href="#features"
                        className="text-sm font-medium text-slate-300 hover:text-white py-2"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        기능
                    </Link>
                    <Link
                        href="#showcase"
                        className="text-sm font-medium text-slate-300 hover:text-white py-2"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        갤러리
                    </Link>

                    {session ? (
                        <>
                            <div className="py-2 text-sm text-zinc-300">
                                {session.user?.name}님 환영합니다
                            </div>
                            <Button
                                variant="ghost"
                                className="w-full justify-start"
                                onClick={() => signOut()}
                            >
                                로그아웃
                            </Button>
                            <Link href="/submit" onClick={() => setIsMobileMenuOpen(false)}>
                                <Button variant="gradient" className="w-full">
                                    프로젝트 등록
                                </Button>
                            </Link>
                        </>
                    ) : (
                        <>
                            <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>
                                <Button variant="ghost" className="w-full justify-start">
                                    로그인
                                </Button>
                            </Link>
                            <Link href="/signup" onClick={() => setIsMobileMenuOpen(false)}>
                                <Button variant="gradient" className="w-full">
                                    회원가입
                                </Button>
                            </Link>
                        </>
                    )}
                </div>
            )}
        </header>
    );
}
