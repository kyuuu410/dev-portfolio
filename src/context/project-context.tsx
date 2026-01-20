"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { MOCK_PROJECTS, Project } from "@/lib/mock-projects";
import { createProjectAction, getProjectsAction, updateProjectAction } from "@/actions/project";

interface ProjectContextType {
    projects: Project[];
    addProject: (project: Omit<Project, "id" | "likes" | "comments" | "views" | "author">) => void;
    updateProject: (id: string, project: Partial<Project>) => void;
    getProject: (id: string) => Project | undefined;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export function ProjectProvider({ children }: { children: React.ReactNode }) {
    const [projects, setProjects] = useState<Project[]>([]);

    // Initial Load from DB
    useEffect(() => {
        const loadProjects = async () => {
            const data = await getProjectsAction();
            setProjects(data);
        };
        loadProjects();
    }, []);

    // No need to save to localStorage anymore

    const addProject = async (newProjectData: Omit<Project, "id" | "likes" | "comments" | "views" | "author">) => {
        const result = await createProjectAction(newProjectData);
        if (result.success && result.project) {
            setProjects((prev) => [result.project!, ...prev]);
        } else {
            alert("프로젝트 생성에 실패했습니다.");
        }
    };

    const updateProject = async (id: string, updatedData: Partial<Project>) => {
        const result = await updateProjectAction(id, updatedData);
        if (result.success && result.project) {
            setProjects((prev) =>
                prev.map((project) => (project.id === id ? result.project! : project))
            );
        } else {
            alert("프로젝트 수정에 실패했습니다.");
        }
    };

    const getProject = (id: string) => {
        return projects.find((p) => p.id === id);
    };

    return (
        <ProjectContext.Provider value={{ projects, addProject, updateProject, getProject }}>
            {children}
        </ProjectContext.Provider>
    );
}

export function useProjects() {
    const context = useContext(ProjectContext);
    if (context === undefined) {
        throw new Error("useProjects must be used within a ProjectProvider");
    }
    return context;
}
