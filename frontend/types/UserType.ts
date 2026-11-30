import type { employeeCategory } from "./CategoryEnum";

export type UserRole = "admin" | "semi_admin" | "employee";
export type UserStatus = "active" | "pending" | "suspended";
export type UserPresence = "online" | "offline";
export type AdminLoginInput = {
  username: string,
  password: string
}
export type EmployeeLoginInput = {
  employeeId: string,
  password: string
}
export type EmployeeSchemaType = {
    _id?  : string,
    employeeSalary : number,
    employeeName : string,
    employeeId? : string,
    role : UserRole,
    password? : string,
    status : UserStatus,
    category : employeeCategory,
    presence :  UserPresence,
    createdAt : Date,
    updatedAt : Date,
}