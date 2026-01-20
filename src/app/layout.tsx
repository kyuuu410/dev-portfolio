import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ProjectProvider } from "@/context/project-context";
import { Providers } from "@/components/providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "DevPortfolio | Engineering Excellence",
  description: "A premium platform to showcase your engineering capabilities.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={cn(inter.variable, outfit.variable, "font-sans antialiased bg-background text-foreground min-h-screen")}>
        <Providers>
          <ProjectProvider>
            {children}
          </ProjectProvider>
        </Providers>
      </body>
    </html>
  );
}
