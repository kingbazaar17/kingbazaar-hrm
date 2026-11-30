export type AdminSchemaType = {
    name: string;
    username: string;
    password: string;
    role: "admin" | "semi_admin";
    status: "active" | "pending" | "suspended";
    presence: "online" | "offline";
}