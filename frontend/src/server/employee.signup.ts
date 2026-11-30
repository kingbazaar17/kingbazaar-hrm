import { createServerFn } from "@tanstack/react-start";
import { connectDB } from "#/db/mongodb";
import User from "#/models/employee.model";
import argon2 from "argon2";
import type { employeeCategory } from "../../types/CategoryEnum";
export const createEmployee = createServerFn({ method: "POST" })
    .validator(
        (data: { employeeId: string; password: string, employeeName : string, employeeSalary : number, category : employeeCategory }) => data
    )
    .handler(async ({ data }) => {
        const employeeId = data.employeeId.trim();
        const password = data.password;
        const employeeName = data.employeeName;
        const employeeSalary = data.employeeSalary;
        const category = data.category;
        // Validate employee ID
        if (!/^KB_[A-Za-z0-9]+$/.test(employeeId)) {
            throw new Error("Invalid employee ID format");
        }

        // Validate password
        if (password.length < 8) {
            throw new Error("Password must be at least 8 characters");
        }

        await connectDB();
        // Check existing employee
        const existingUser = await User.findOne({ employeeId });
        if (existingUser) {
            throw new Error("Employee ID already registered");
        }

        // Hash password using Argon2id
        const hashedPassword = await argon2.hash(password, {
            type: argon2.argon2id,
            memoryCost: 19456,
            timeCost: 2,
            parallelism: 1,
        });

        // Create employee
        const user = await User.create({
            employeeId,
            password: hashedPassword,
            role: "employee",
            status: "active",
            employeeName,
            employeeSalary,
            category,
            presence: "online",
        });
        if(user)
        {
            return {
                success: true,
                message: "Employee created successfully",
            };

        }
        return {
            success : false,
            error : "Employee creation failed",
        }
    });