
  import mongoose, { Model, Schema } from "mongoose";
  import type { EmployeeSchemaType } from "../../types/UserType";
  import { employeeCategory } from "../../types/CategoryEnum";

  const EmployeeSchema = new Schema<EmployeeSchemaType>(
    {
      employeeId: {
        type: String,
        trim: true,
        uppercase: true,
      },
      employeeName : {
        type : String,
        trim : true,
        required : true,
      },
      employeeSalary : {
        type : Number,
        required : true,
      },
      category : {
        type : String,
        enum : Object.values(employeeCategory),
        required : true,
      },
      password: {
        type: String,
        required: true,
        select: false,
      },

      role: {
        type: String,
        enum: ["employee"],
        required: true,
        immutable: true,
      },

      status: {
        type: String,
        enum: ["active", "pending", "suspended"],
        default: "active",
        required: true,
      },

      presence: {
        type: String,
        enum: ["online", "offline"],
        default: "offline",
        required: true,
      },
    },
    {
      timestamps: true,
    },
  );

  // Each supplied username or employee ID must be unique.
  // Partial indexes allow accounts to omit the identifier they don't use.
  EmployeeSchema.index(
    { username: 1 },
    {
      unique: true,
      partialFilterExpression: {
        username: { $type: "string" },
      },
    },
  );

  EmployeeSchema.index(
    { employeeId: 1 },
    {
      unique: true,
      partialFilterExpression: {
        employeeId: { $type: "string" },
      },
    },
  );
  const EmployeeModel : Model<EmployeeSchemaType> = mongoose.models.employees as Model<EmployeeSchemaType> ||mongoose.model<EmployeeSchemaType>("employees", EmployeeSchema);

  export default EmployeeModel;
