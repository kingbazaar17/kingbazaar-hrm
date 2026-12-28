import type { LogoutType } from "./LogoutType"
export type AttendanceLogoutType = 
{
  success: boolean,
  message:string,
  data: {
    checkIn: Date,
    checkOut: Date,
    logoutType: LogoutType,
    workingDuration: {
      hours: number,
      minutes: number,
      seconds: number,
      totalSeconds: number,
      formatted: string
    }
  }
}