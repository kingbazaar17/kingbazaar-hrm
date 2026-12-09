
import { useEffect, useState } from "react";
import { checkCamera } from "../helpers/check.camera";
export default function CameraGuard() {
  const [status, setStatus] = useState<
    "checking" | "available" | "unavailable"
  >("checking");

  useEffect(() => {
    const detectCamera = async () => {
      try {
        const result = await checkCamera();

        setStatus(
          result.supported && result.available
            ? "available"
            : "unavailable"
        );
      } catch {
        setStatus("unavailable");
      }
    };

    detectCamera();
  }, []);

  if (status === "checking") {
    return (
      <div className="flex dark:text-white  min-h-screen items-center justify-center text-2xl tracking-wide 
      font-semibold absolute inset-0 not-dark:bg-white dark:bg-neutral-800  max-h-screen text-center z-999">
        Checking device compatibility...
      </div>
    );
  }

  if (status === "unavailable") {
    return (
      <div className="flex min-h-screen max-h-fit items-center justify-center p-6 absolute inset-0 bg-neutral-800 z-999">
        <div className="max-w-md text-center">
          <h1 className="text-2xl font-semibold">
            Camera Required
          </h1>

          <p className="mt-3 text-gray-300">
            A device with a working camera is required to
            access King Bazar HRM. Please connect or enable
            your camera and try again.
          </p>

          <button
            onClick={() => {
              setStatus("checking");
              window.location.reload();
            }}
            className="mt-5 rounded-lg bg-black px-5 py-2.5 text-white"
          >
            Retry, if not working allow the permission manually
          </button>
        </div>
      </div>
    );
  }
}
