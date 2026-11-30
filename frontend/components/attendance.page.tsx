import { useEffect, useState } from "react";
import Camera from "./camera";
import { checkUserSession } from "#/server/user.session";
export default function AttendancePage() {
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  useEffect(() => {
    fetch("http://localhost:9000/cors-test", {
      credentials: "include",
    })
      .then(res => res.json())
      .then(console.log)
      .catch(console.error);
  },[])
const handleCapture = async (photo: Blob) => {
  try {
    setUploading(true);
    setMessage("");

    const session = await checkUserSession();
    console.log(session);
    
    if(!session.authenticated || session.accountType !== "employee" || !session.user?.employeeId)
    {
      throw new Error("Employee login required")
    }
    const extensionMap: Record<string, string> = {
      "image/jpeg": "jpg",
      "image/png": "png",
      "image/webp": "webp",
    };
    
    const extension = extensionMap[photo.type];
    
    if (!extension) {
      throw new Error("Unsupported image format");
    }
    const employeeId = session.user.employeeId;
    const formData = new FormData();
    formData.append("photo", photo, `attendance.${extension}`);
    formData.append("employeeId", employeeId);
     console.log("Gand the data ",formData);
     
    const response = await fetch(
      "http://localhost:9000/api/attendance/capture",
      {
        method: "POST",
        body: formData,
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Attendance failed");
    }

    setMessage("Attendance recorded successfully!");
  } catch (error) {
    setMessage(
      error instanceof Error ? error.message : "Something went wrong"
    );
  } finally {
    setUploading(false);
  }
};

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Attendance</h1>

      <Camera onCapture={handleCapture} />

      {uploading && <p>Uploading attendance photo...</p>}

      {message && <p>{message}</p>}
    </div>
  );
}