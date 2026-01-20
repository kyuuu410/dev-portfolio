export { default } from "next-auth/middleware";

export const config = {
    matcher: [
        "/submit",
        "/profile",
        "/project/:path*/edit",
    ],
};
