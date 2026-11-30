
export async function checkCamera() {
  if (
    typeof navigator === "undefined" ||
    !navigator.mediaDevices?.getUserMedia
  ) {
    return {
      supported: false,
      available: false,
      error: "Camera API not supported",
    };
  }

  if (!window.isSecureContext) {
    return {
      supported: false,
      available: false,
      error: "HTTPS is required",
    };
  }

  let stream: MediaStream | null = null;

  try {
    stream = await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: false,
    });

    return {
      supported: true,
      available: stream.getVideoTracks().length > 0,
      error: null,
    };
  } catch (error) {
    console.error("Camera error:", error);

    return {
      supported: true,
      available: false,
      error:
        error instanceof Error
          ? error.name
          : "Camera access failed",
    };
  } finally {
    stream?.getTracks().forEach(track => track.stop());
  }
}
