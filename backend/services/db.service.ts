import connectDB from "../utils/db";
export async function startDbService() {
  await connectDB(); 
}