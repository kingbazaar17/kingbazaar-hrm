
import { useEffect, useRef, useState } from "react";
import {LuX} from "react-icons/lu"
interface CameraProps {
  onCapture?: (photo: Blob) => void;
}

const Camera = ({ onCapture }: CameraProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
  };

  const openCamera = async () => {
    try {
      setIsLoading(true);
      setError("");
      setCapturedPhoto(null);
      setIsOpen(true);

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
        },
        audio: false,
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to access camera"
      );
      setIsOpen(false);
      stopCamera();
    } finally {
      setIsLoading(false);
    }
  };

  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || !canvas || !video.videoWidth) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context = canvas.getContext("2d");

    if (!context) return;

    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    const image = canvas.toDataURL("image/jpeg", 0.9);

    setCapturedPhoto(image);
    stopCamera();
  };

  const usePhoto = () => {
    const canvas = canvasRef.current;

    if (!canvas || !capturedPhoto) return;

    canvas.toBlob((blob) => {
      if (!blob) {
        setError("Unable to process captured photo");
        return;
      }

      onCapture?.(blob);
      setIsOpen(false);
      setCapturedPhoto(null);
    }, "image/jpeg", 0.9);
  };

  const closeCamera = () => {
    stopCamera();
    setIsOpen(false);
    setCapturedPhoto(null);
    setError("");
  };

  useEffect(() => {
    return () => stopCamera();
  }, []);

  return (
    <>
      {/* Open Camera Button */}
      <button
        onClick={openCamera}
        disabled={isLoading}
        className="px-3 md:px-5 py-2 font-semibold transition active:scale-95 bg-green-500 dark:text-black text-xs md:text-sm"
      >
        {isLoading ? "Opening camera..." : "Login"}
      </button>

      {error && (
        <p className="mt-2 text-sm text-red-500">{error}</p>
      )}

      {/* Camera Popup */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-6">

          <div className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-neutral-950 text-white shadow-2xl">

            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <h2 className="text-lg font-semibold">
                  Capture Photo
                </h2>
                <p className="text-xs text-neutral-400">
                  King Bazar HRM · Attendance Verification
                </p>
              </div>

              <button
                onClick={closeCamera}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-xl hover:bg-white/20"
                aria-label="Close camera"
              >
                <LuX/>
              </button>
            </div>

            {/* Camera Preview */}
            <div className="relative aspect-4/3 w-full overflow-hidden bg-black">

              {!capturedPhoto ? (
                <>
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="h-full w-full object-cover"
                  />

                  {/* Camera Frame */}
                  <div className="pointer-events-none absolute inset-5 rounded-2xl border border-white/40" />

                  {/* Live Indicator */}
                  <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-black/50 px-3 py-1.5 text-xs backdrop-blur-md">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
                    LIVE
                  </div>

                  <div className="absolute bottom-5 left-0 right-0 text-center text-sm text-white drop-shadow-lg">
                    Position yourself inside the frame
                  </div>
                </>
              ) : (
                <>
                  <img
                    src={capturedPhoto}
                    alt="Captured attendance photo"
                    className="h-full w-full object-cover"
                  />

                  <div className="absolute left-5 top-5 rounded-full bg-green-600 px-3 py-1.5 text-xs font-semibold">
                    PHOTO CAPTURED
                  </div>
                </>
              )}

              {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-black">
                  <p className="text-sm text-white">
                    Starting camera...
                  </p>
                </div>
              )}
            </div>

            {/* Controls */}
            <div className="space-y-4 px-5 py-6">

              {!capturedPhoto ? (
                <>
                  <p className="text-center text-sm text-neutral-400">
                    Make sure your face is clearly visible.
                  </p>

                  <div className="flex justify-center">
                    <button
                      onClick={capturePhoto}
                      disabled={isLoading}
                      aria-label="Capture photo"
                      className="flex h-16 w-16 items-center cursor-pointer justify-center rounded-full border-[5px] border-white/30 bg-white transition active:scale-90 disabled:opacity-50"
                    >
                      <span className="h-11 w-11 rounded-full border-2 border-neutral-900" />
                    </button>
                  </div>

                  <p className="text-center text-xs text-neutral-500">
                    Tap to capture
                  </p>
                </>
              ) : (
                <div className="flex gap-3">
                  <button
                    onClick={openCamera}
                    className="flex-1 rounded-xl border border-white/20 py-3 text-sm font-semibold hover:bg-white/10"
                  >
                    Retake
                  </button>

                  <button
                    onClick={usePhoto}
                    className="flex-1 rounded-xl bg-white py-3 text-sm font-semibold text-black hover:bg-neutral-200"
                  >
                    Use Photo
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <canvas ref={canvasRef} className="hidden" />
    </>
  );
};

export default Camera;
