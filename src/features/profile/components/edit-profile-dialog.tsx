"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Settings } from "lucide-react";
import { updateProfileAction } from "@/actions/user";

interface EditProfileDialogProps {
    currentBio?: string | null;
    currentAvatar?: string | null;
}

export function EditProfileDialog({ currentBio, currentAvatar }: EditProfileDialogProps) {
    const router = useRouter();
    const [open, setOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [bio, setBio] = useState(currentBio || "");
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState(currentAvatar || "");

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) {
            setFile(selectedFile);
            setPreview(URL.createObjectURL(selectedFile));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        const formData = new FormData();
        formData.append("bio", bio);
        if (file) {
            formData.append("avatar", file);
        }

        const result = await updateProfileAction(formData);

        if (result.success) {
            setOpen(false);
            router.refresh();
        } else {
            alert("프로필 수정 실패");
        }
        setIsLoading(false);
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" className="border-white/10 hover:bg-white/5">
                    <Settings className="w-4 h-4 mr-2" />
                    프로필 편집
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] bg-zinc-950 border-zinc-800 text-zinc-100">
                <DialogHeader>
                    <DialogTitle>프로필 편집</DialogTitle>
                    <DialogDescription>
                        프로필 정보를 수정합니다.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="grid gap-4 py-4">
                    <div className="grid gap-2">
                        <Label>아바타</Label>
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-full overflow-hidden bg-zinc-900 border border-zinc-800">
                                {preview ? (
                                    <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-zinc-500 text-xs">
                                        No Image
                                    </div>
                                )}
                            </div>
                            <Input
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                                className="bg-zinc-900 border-zinc-800 flex-1"
                            />
                        </div>
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="bio">자기소개</Label>
                        <Textarea
                            id="bio"
                            value={bio}
                            onChange={(e) => setBio(e.target.value)}
                            className="bg-zinc-900 border-zinc-800 min-h-[100px]"
                            placeholder="자신을 소개해보세요."
                        />
                    </div>
                    <DialogFooter>
                        <Button type="submit" disabled={isLoading} variant="gradient">
                            {isLoading ? "저장 중..." : "저장하기"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
