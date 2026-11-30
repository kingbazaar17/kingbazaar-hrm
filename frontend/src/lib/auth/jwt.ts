import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../../../helpers/env.provider";
import { setCookie } from "@tanstack/react-start/server";
import { ACCESS_COOKIE } from "../../../helpers/access.cookie";

const JWT_ISSUER = "hrm";
const JWT_AUDIENCE = "hrm-app";
const ACCESS_TOKEN_EXPIRY = "24h";

function getJwtSecret(): string {
    if (!JWT_SECRET || JWT_SECRET.length < 32) {
        throw new Error("JWT_SECRET must be configured with at least 32 characters");
    }

    return JWT_SECRET;
}

export function signAccessToken(_id: string): string {
    return jwt.sign({}, getJwtSecret(), {
        algorithm: "HS512",
        subject: _id,
        issuer: JWT_ISSUER,
        audience: JWT_AUDIENCE,
        expiresIn: ACCESS_TOKEN_EXPIRY,
    });
}

function clearAccessCookie() {
    setCookie(ACCESS_COOKIE, "", {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 0,
    });
}

export function verifyAccessToken(token: string): string | null {
    try {
        const payload = jwt.verify(token, getJwtSecret(), {
            algorithms: ["HS512"],
            issuer: JWT_ISSUER,
            audience: JWT_AUDIENCE,
        });

        if (typeof payload === "string" || !payload.sub) {
            clearAccessCookie();
            return null;
        }

        return payload.sub;
    } catch (err: unknown) {
        if (
            err instanceof jwt.TokenExpiredError ||
            err instanceof jwt.JsonWebTokenError ||
            err instanceof jwt.NotBeforeError
        ) {
            clearAccessCookie();
            return null;
        }
        // Unexpected server errors should not be silently treated as invalid tokens.
        throw err;
    }
}