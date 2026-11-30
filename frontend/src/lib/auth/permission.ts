import { getSessionUser } from "./session";
export async function requireAdmin() {
    const user = await getSessionUser();
    if(!user || user.role !== "admin")
    {
        throw new Error("Unauthorized");
    }
    return user;
} 
export async function requireAdminorSemiAdmin()
{
    const user = await getSessionUser();
    if(!user || !["admin", "semi-admin"].includes(user.role))
    {
        throw new Error("Unauthorized");
    }
    return user;
}