import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import {cookies} from 'next/headers'
import api from "@/utils/axios";

const handler = NextAuth({

    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        }),
    ],

    pages: {
        signIn: "/login",
    },

    callbacks: {

        async signIn({user}) {

            if (!user) return false;

            const response = await api.post("/api/account/google-login", {
                email: user.email,
                name: user.name,
                image: user.image,
                googleId: user.id
            }, {
                headers: {"Content-Type": "application/json"}
            });

            if (response.status !== 200) {
                const errorData = await response.data;
                const localeCookie = await cookies();
                const locale = localeCookie.get("NEXT_LOCALE")?.value ?? "en";
                return `/${locale}/login?error=${encodeURIComponent(errorData.message)}`;
            }

            const data = await response.data;

            const cookieStore = await cookies();
            const thirtyMinutes = 60 * 30;

            cookieStore.set("jwt", data.jwt, {path: "/", httpOnly: false, maxAge: thirtyMinutes, sameSite: "strict"});
            cookieStore.set("id", data.encryptedId, {
                path: "/",
                httpOnly: false,
                maxAge: thirtyMinutes,
                sameSite: "strict"
            });
            cookieStore.set("role", data.encryptedRole, {
                path: "/",
                httpOnly: false,
                maxAge: thirtyMinutes,
                sameSite: "strict"
            });
            cookieStore.set("userId", data.encryptedUserId, {
                path: "/",
                httpOnly: false,
                maxAge: thirtyMinutes,
                sameSite: "strict"
            });

            // Redirect with user ID in URL params
            const localeCookie = await cookies();
            const locale = localeCookie.get("NEXT_LOCALE")?.value ?? "en";
            return `/${locale}/?userId=${encodeURIComponent(data.userId)}`;
        },

    },
});

export {handler as GET, handler as POST};
