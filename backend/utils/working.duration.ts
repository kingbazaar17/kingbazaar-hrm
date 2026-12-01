
interface WorkingDuration {
    hours: number;
    minutes: number;
    seconds: number;
    totalSeconds: number;
}

export function calculateWorkingDuration(
    checkIn: Date,
    checkOut: Date = new Date()
): WorkingDuration {

    const difference = checkOut.getTime() - checkIn.getTime();

    if (isNaN(difference) || difference < 0) {
        throw new Error("Invalid check-in or check-out time");
    }

    const totalSeconds = Math.floor(difference / 1000);

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return {
        hours,
        minutes,
        seconds,
        totalSeconds
    };
}
