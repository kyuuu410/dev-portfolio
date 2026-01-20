"use client";

import { useState } from "react";
import { Loader2, ExternalLink, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SecureIframeProps {
    src: string;
    title: string;
    className?: string;
}

export function SecureIframe({ src, title, className }: SecureIframeProps) {
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);

    // Strict Sandbox Policy: NO allow-same-origin
    // This prevents the iframe from accessing the parent's cookies/storage
    // UPDATE: Added allow-same-origin to support local development (localhost) embedding.
    const sandboxPolicy = "allow-scripts allow-forms allow-popups allow-same-origin";

    return (
        <div className={cn("relative w-full h-full bg-slate-900 rounded-xl overflow-hidden border border-white/10", className)}>
            {/* Header / Toolbar */}
            <div className="absolute top-0 left-0 right-0 h-10 bg-slate-950 border-b border-white/10 flex items-center justify-between px-4 z-10">
                <div className="flex items-center gap-2">
                    <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                        <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
                    </div>
                    <span className="text-xs text-slate-500 ml-2 font-mono truncate max-w-[200px]">{src}</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 text-[10px] text-slate-500 bg-slate-900 px-2 py-0.5 rounded border border-white/5">
                        <AlertTriangle className="w-3 h-3" />
                        <span>Sandboxed</span>
                    </div>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 text-slate-400 hover:text-white"
                        onClick={() => window.open(src, "_blank")}
                        title="Open in new tab"
                    >
                        <ExternalLink className="w-3 h-3" />
                    </Button>
                </div>
            </div>

            {/* Loading State */}
            {isLoading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900 z-0">
                    <Loader2 className="w-8 h-8 text-violet-500 animate-spin mb-2" />
                    <p className="text-sm text-slate-400">Loading Secure Environment...</p>
                </div>
            )}

            {/* Iframe */}
            <iframe
                src={src}
                title={title}
                sandbox={sandboxPolicy}
                className={cn("w-full h-full pt-10 bg-white", isLoading ? "opacity-0" : "opacity-100")}
                onLoad={() => setIsLoading(false)}
                onError={() => setHasError(true)}
            />

            {/* Error State Overlay */}
            {hasError && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/90 z-20">
                    <AlertTriangle className="w-10 h-10 text-red-500 mb-2" />
                    <p className="text-white font-medium">Failed to load preview</p>
                    <p className="text-sm text-slate-400 mb-4">The content might be blocked by X-Frame-Options.</p>
                    <Button variant="outline" onClick={() => window.open(src, "_blank")}>
                        Open in New Tab
                    </Button>
                </div>
            )}
        </div>
    );
}
