import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-slate-950 border-t border-white/5 py-12">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center text-white font-bold text-xl border border-zinc-700">
                                D
                            </div>
                            <span className="font-heading font-bold text-xl text-white tracking-tight">
                                DevPortfolio
                            </span>
                        </Link>
                        <p className="text-slate-400 text-sm max-w-xs">
                            검증된 코드 분석과 함께 엔지니어링 역량을 증명하는 차세대 플랫폼.
                        </p>
                    </div>

                    <div>
                        <h3 className="font-heading font-semibold text-white mb-4">플랫폼</h3>
                        <ul className="space-y-2">
                            <li><Link href="#" className="text-slate-400 hover:text-violet-400 text-sm transition-colors">기능 소개</Link></li>
                            <li><Link href="#" className="text-slate-400 hover:text-violet-400 text-sm transition-colors">갤러리</Link></li>
                            <li><Link href="#" className="text-slate-400 hover:text-violet-400 text-sm transition-colors">요금제</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-heading font-semibold text-white mb-4">법적 고지</h3>
                        <ul className="space-y-2">
                            <li><Link href="#" className="text-slate-400 hover:text-violet-400 text-sm transition-colors">개인정보처리방침</Link></li>
                            <li><Link href="#" className="text-slate-400 hover:text-violet-400 text-sm transition-colors">이용약관</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-slate-500 text-xs">
                        © 2026 DevPortfolio Inc. All rights reserved.
                    </p>
                    <div className="flex gap-4">
                        {/* Social Icons could go here */}
                    </div>
                </div>
            </div>
        </footer>
    );
}
