export interface AnalysisMetric {
    label: string;
    score: number;
    status: "excellent" | "good" | "warning" | "poor";
    description: string;
}

export interface ProjectAnalysis {
    overallScore: number;
    metrics: {
        performance: AnalysisMetric;
        accessibility: AnalysisMetric;
        bestPractices: AnalysisMetric;
        seo: AnalysisMetric;
    };
    aiSummary: string;
    codeQuality: {
        bugs: number;
        vulnerabilities: number;
        codeSmells: number;
        coverage: number;
    };
    techStack: string[];
}

export const MOCK_ANALYSIS: ProjectAnalysis = {
    overallScore: 92,
    metrics: {
        performance: {
            label: "Performance",
            score: 98,
            status: "excellent",
            description: "Fast FCP and LCP times. Images are optimized.",
        },
        accessibility: {
            label: "Accessibility",
            score: 100,
            status: "excellent",
            description: "All ARIA labels present. Keyboard navigation works perfectly.",
        },
        bestPractices: {
            label: "Best Practices",
            score: 95,
            status: "excellent",
            description: "Uses HTTPS, modern image formats, and correct doctype.",
        },
        seo: {
            label: "SEO",
            score: 85,
            status: "good",
            description: "Meta description is missing on some sub-pages.",
        },
    },
    aiSummary: `
    This project demonstrates a **high level of engineering maturity**. 
    The use of **Next.js App Router** effectively handles server-side rendering, resulting in excellent performance scores.
    
    The component architecture is modular, with a clear separation of concerns between UI and business logic.
    However, the **SEO strategy** could be improved by adding dynamic metadata to dynamic routes.
    
    Security-wise, the implementation of **Supabase RLS policies** is robust, but I recommend adding rate limiting to the API endpoints.
  `,
    codeQuality: {
        bugs: 0,
        vulnerabilities: 0,
        codeSmells: 12,
        coverage: 85,
    },
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Framer Motion"],
};
