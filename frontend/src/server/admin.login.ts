import { createServerFn } from "@tanstack/react-start";
import { setCookie } from "@tanstack/react-start/server";
import { connectDB } from "#/db/mongodb";
import { verifyPassword } from "#/lib/auth/password";
import { signAccessToken } from "#/lib/auth/jwt";
import { adminLoginSchema } from "../../schema/AdminloginSchema";
import AdminModel from "#/models/admin.model";
import { ACCESS_COOKIE } from "../../helpers/access.cookie";
export const adminLogin = createServerFn({ method: "POST" }).validator(adminLoginSchema).handler(async ({ data }) => {
    await connectDB();
    const admin = await AdminModel.findOne({
        username: data.username,
        role: "admin",
        status: "active",
    }).select("+password");
    if (!admin) {
        throw new Error("Invalid username or password");
    }
    const isValid = await verifyPassword(admin.password as string,
        data.password);
    if (!isValid) {
        throw new Error("Invalid username or password");
    }
    const token = signAccessToken(admin._id.toString());
    setCookie(ACCESS_COOKIE, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 7 * 24 * 60 * 60,
    });
    return {
        success: true,
        admin: {
            _id: admin._id.toString(),
            name: admin.name,
            username: admin.username,
            role: admin.role,
        }
    }
});
export const semiadminLogin = createServerFn({ method: "POST" }).validator(adminLoginSchema).handler(async ({ data }) => {
    await connectDB();
    const semi_admin = await AdminModel.findOne({
        username: data.username,
        role: "semi_admin",
        status: "active",
    }).select("+password");
    if (!semi_admin) {
        throw new Error("Invalid username or password");
    }
    const isValid = await verifyPassword(semi_admin.password as string,
        data.password);
    if (!isValid) {
        throw new Error("Invalid username or password");
    }
    const token = signAccessToken(semi_admin._id.toString());
    setCookie(ACCESS_COOKIE, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 7 * 24 * 60 * 60,
    });
    return {
        success: true,
        semi_admin: {
            _id: semi_admin._id.toString(),
            name: semi_admin.name,
            username: semi_admin.username,
            role: semi_admin.role,
        }
    }
});

