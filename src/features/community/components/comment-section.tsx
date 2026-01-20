"use client";

import { Button } from "@/components/ui/button";
import { CommentItem } from "./comment-item";
import { Send } from "lucide-react";

const MOCK_COMMENTS = [
    {
        id: 1,
        author: "김개발",
        content: "아키텍처가 정말 탄탄하네요. 상태 관리를 어떻게 하셨는지 궁금합니다. React Query 도입은 고려해 보셨나요?",
        timestamp: "2시간 전",
        likes: 12,
        replies: 2,
        isPro: true,
    },
    {
        id: 2,
        author: "박디자이너",
        content: "UI가 정말 깔끔합니다! 다만 보조 버튼의 명암비가 조금 더 높으면 접근성에 좋을 것 같아요.",
        timestamp: "5시간 전",
        likes: 8,
        replies: 1,
        isPro: false,
    },
    {
        id: 3,
        author: "이오픈",
        content: "오픈소스인가요? 컴포넌트 라이브러리에 기여하고 싶습니다.",
        timestamp: "1일 전",
        likes: 5,
        replies: 0,
        isPro: true,
    },
];

export function CommentSection() {
    return (
        <div className="flex flex-col h-full">
            <div className="p-4 border-b border-white/5 bg-slate-900/50">
                <h3 className="text-sm font-semibold text-slate-400 mb-3">토론 (3)</h3>
                <div className="flex gap-2">
                    <input
                        type="text"
                        placeholder="댓글을 입력하세요..."
                        className="flex-1 bg-slate-950 border border-white/10 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:border-violet-500 transition-colors placeholder:text-slate-600"
                    />
                    <Button size="icon" variant="gradient" className="h-[38px] w-[38px]">
                        <Send className="w-4 h-4" />
                    </Button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar">
                {MOCK_COMMENTS.map((comment) => (
                    <CommentItem key={comment.id} {...comment} />
                ))}
            </div>
        </div>
    );
}
