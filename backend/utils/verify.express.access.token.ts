import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../helpers/env.provider"; 
const JWT_ISSUER = "hrm";
const JWT_AUDIENCE = "hrm-app";

export function verifyExpressAccessToken(token: string): string | null {
  try {
    const payload = jwt.verify(token, JWT_SECRET, {
      algorithms: ["HS512"],
      issuer: JWT_ISSUER,
      audience: JWT_AUDIENCE,
    });

    if (typeof payload === "string" || !payload.sub) {
      return null;
    }

    return payload.sub;
  } catch {
    return null;
  }
}