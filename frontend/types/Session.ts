import type { AdminSchemaType } from "./AdminType";
import type { EmployeeSchemaType } from "./UserType";

export type Session =
    | {
        authenticated: true;
        accountType: "employee";
        user: EmployeeSchemaType;
    }
    | {
        authenticated: true;
        accountType: "admin";
        user: AdminSchemaType;
    }
    | {
        authenticated: false;
    };