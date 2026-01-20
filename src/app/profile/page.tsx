import { getMyProfile } from "@/actions/user";
import { Navbar } from "@/components/layout/navbar";
import { ProjectCard } from "@/features/project/components/project-card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Settings, Plus } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { EditProfileDialog } from "@/features/profile/components/edit-profile-dialog";

export default async function ProfilePage() {
    const profile = await getMyProfile();

    if (!profile) {
        redirect("/login");
    }

    return (
        <div className="min-h-screen bg-background text-foreground">
            <Navbar />

            <main className="container mx-auto px-4 pt-24 pb-12">
                {/* Profile Header */}
                <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-16">
                    <Avatar className="w-32 h-32 border-4 border-zinc-800 shadow-xl">
                        <AvatarImage src={profile.avatar || ""} alt={profile.username} />
                        <AvatarFallback className="text-4xl bg-zinc-800 text-zinc-400">
                            {profile.username[0].toUpperCase()}
                        </AvatarFallback>
                    </Avatar>

                    <div className="flex-1 text-center md:text-left space-y-4">
                        <div>
                            <h1 className="text-3xl font-bold mb-2">{profile.username}</h1>
                            <p className="text-zinc-400 max-w-lg mx-auto md:mx-0">
                                {profile.bio || "아직 자기소개가 없습니다."}
                            </p>
                        </div>

                        <div className="flex items-center justify-center md:justify-start gap-4">
                            <EditProfileDialog
                                currentBio={profile.bio}
                                currentAvatar={profile.avatar}
                            />
                        </div>
                    </div>

                    <div className="flex gap-8 text-center">
                        <div>
                            <div className="text-2xl font-bold">{profile.projects.length}</div>
                            <div className="text-sm text-zinc-500">Projects</div>
                        </div>
                        <div>
                            <div className="text-2xl font-bold">0</div>
                            <div className="text-sm text-zinc-500">Likes</div>
                        </div>
                        <div>
                            <div className="text-2xl font-bold">0</div>
                            <div className="text-sm text-zinc-500">Followers</div>
                        </div>
                    </div>
                </div>

                {/* Projects Grid */}
                <div className="space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold">내 프로젝트</h2>
                        <Link href="/submit">
                            <Button variant="gradient" size="sm">
                                <Plus className="w-4 h-4 mr-2" />
                                새 프로젝트
                            </Button>
                        </Link>
                    </div>

                    {profile.projects.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {profile.projects.map((project) => (
                                <ProjectCard key={project.id} project={project} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 border border-dashed border-zinc-800 rounded-2xl bg-zinc-900/30">
                            <p className="text-zinc-400 mb-4">아직 등록된 프로젝트가 없습니다.</p>
                            <Link href="/submit">
                                <Button variant="outline">첫 프로젝트 등록하기</Button>
                            </Link>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
