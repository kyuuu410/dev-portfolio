export interface Project {
    id: string;
    title: string;
    description: string;
    author: {
        name: string;
        avatar: string;
    };
    thumbnail: string;
    techStack: string[];
    likes: number;
    comments: number;
    views: number;
    demoUrl?: string;
    repoUrl?: string;
    isLiked?: boolean;
}

export const MOCK_PROJECTS: Project[] = [
    {
        id: "1",
        title: "AI 기반 일정 관리 비서",
        description: "자연어 처리를 통해 일정을 자동으로 등록하고 관리해주는 스마트 캘린더 앱입니다.",
        author: { name: "김개발", avatar: "" },
        thumbnail: "from-violet-500 to-purple-500",
        techStack: ["Next.js", "OpenAI", "Supabase"],
        likes: 128,
        comments: 32,
        views: 1205,
    },
    {
        id: "2",
        title: "실시간 협업 화이트보드",
        description: "Socket.io를 활용한 저지연 실시간 드로잉 및 협업 도구입니다. 무한 캔버스를 지원합니다.",
        author: { name: "이프론트", avatar: "" },
        thumbnail: "from-blue-500 to-cyan-500",
        techStack: ["React", "Socket.io", "Canvas API"],
        likes: 85,
        comments: 14,
        views: 890,
    },
    {
        id: "3",
        title: "블록체인 투표 시스템",
        description: "이더리움 스마트 컨트랙트를 활용한 위변조 불가능한 투표 시스템 데모입니다.",
        author: { name: "박체인", avatar: "" },
        thumbnail: "from-emerald-500 to-green-500",
        techStack: ["Solidity", "Web3.js", "Next.js"],
        likes: 245,
        comments: 56,
        views: 3400,
    },
    {
        id: "4",
        title: "3D 제품 쇼케이스",
        description: "Three.js를 사용하여 웹에서 제품을 360도로 돌려보고 커스터마이징할 수 있는 쇼핑몰입니다.",
        author: { name: "최디자인", avatar: "" },
        thumbnail: "from-orange-500 to-red-500",
        techStack: ["Three.js", "R3F", "Zustand"],
        likes: 156,
        comments: 28,
        views: 2100,
    },
    {
        id: "5",
        title: "개발자 포트폴리오 플랫폼",
        description: "현재 보고 계신 이 플랫폼입니다! Next.js 14와 Tailwind CSS로 제작되었습니다.",
        author: { name: "관리자", avatar: "" },
        thumbnail: "from-slate-700 to-slate-900",
        techStack: ["Next.js", "Tailwind", "TypeScript"],
        likes: 999,
        comments: 100,
        views: 5000,
    },
    {
        id: "6",
        title: "음성 인식 메모장",
        description: "Web Speech API를 활용하여 말하는 대로 적히는 메모장입니다. 오프라인 지원.",
        author: { name: "정음성", avatar: "" },
        thumbnail: "from-pink-500 to-rose-500",
        techStack: ["JavaScript", "PWA", "IndexedDB"],
        likes: 45,
        comments: 8,
        views: 450,
    },
];
