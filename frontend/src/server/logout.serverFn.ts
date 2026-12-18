import { createServerFn } from "@tanstack/react-start";
import { deleteCookie } from "@tanstack/react-start/server";
import { ACCESS_COOKIE } from "../../helpers/access.cookie";
export const Logout = createServerFn({
    method: "POST",
}).handler(async () => {
    deleteCookie(ACCESS_COOKIE, {
        path: "/",
    });
    return {
        success: true,
        message: "Logged out successfully",
    };
});