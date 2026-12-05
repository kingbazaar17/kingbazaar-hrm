import type { Request, Response } from "express";
import EmployeeModel from "../model/employee.model";
import connectDB from "../utils/db";
export const getAllEmployees = async (req : Request, res : Response) =>{
    await connectDB();
    const employee = await EmployeeModel.find({}).select("employeeId employeeName category employeeSalary").sort({createdAt : -1}).lean();
    return res.status(200).json({
        success : true,
        data : employee.map((e)=>({
                employeeId : e.employeeId,
                employeeName : e.employeeName,
                employeeSalary  : e.employeeSalary,
                category : e.category,
        }))
    });
}