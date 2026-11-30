
import { useEffect, useState } from "react";

interface AttendanceTimerProps {
  endsAt: string;
}

export default function AttendanceTimer({ endsAt }: AttendanceTimerProps) {
  const calculateRemaining = () => {
    return Math.max(0, new Date(endsAt).getTime() - Date.now());
  };

  const [remaining, setRemaining] = useState(calculateRemaining);

  useEffect(() => {
    const interval = setInterval(() => {
      setRemaining(calculateRemaining());
    }, 1000);

    return () => clearInterval(interval);
  }, [endsAt]);

  const hours = Math.floor(remaining / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);

  return (
    <div className="rounded-xl border p-5">
      <p className="text-sm text-gray-500">
        Remaining attendance time
      </p>

      <h2 className="mt-2 text-3xl font-bold tabular-nums">
        {String(hours).padStart(2, "0")}:
        {String(minutes).padStart(2, "0")}:
        {String(seconds).padStart(2, "0")}
      </h2>

      {remaining === 0 && (
        <p className="mt-2 text-sm text-red-500">
          Your 8-hour attendance timer has ended.
        </p>
      )}
    </div>
  );
}
