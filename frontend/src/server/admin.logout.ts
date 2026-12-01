import { setCookie } from "@tanstack/react-start/server"
import { ACCESS_COOKIE } from "../../helpers/access.cookie"
import { createServerFn } from "@tanstack/react-start"

export const LogoutCookie_clear = createServerFn({ method: "POST" }).handler(async () => {
    {
        setCookie(ACCESS_COOKIE, "", {
            httpOnly: true,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
            path: "/",
            maxAge: 0,
        })
        return { success: true }
    }
});