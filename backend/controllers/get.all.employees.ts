import type { Request, Response } from "express";
import EmployeeModel from "../model/employee.model";
import connectDB from "../utils/db";
export const getAllEmployees = async (req : Request, res : Response) =>{
    console.log("Controller reached");
    
    await connectDB();
    const employee = await EmployeeModel.find({}).select("employeeId employeeName category employeeSalary").sort({createdAt : -1}).lean();
    console.log("All employees in backend",employee.map((e)=>({
                employeeId : e.employeeId,
                employeeName : e.employeeName,
                employeeSalary  : e.employeeSalary,
                category : e.category,
        })));
    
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