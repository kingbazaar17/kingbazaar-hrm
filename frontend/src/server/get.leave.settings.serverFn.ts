import { createServerFn } from "@tanstack/react-start";
import { BACKEND_URL } from "../../helpers/env.provider";
import type { LeaveSettingsType } from "../../types/LeaveSettingsType";

export const getLeaveSettingsServerFn = createServerFn({
    method  :"GET"
}).handler(async () =>{
    const response = await fetch(`${BACKEND_URL}/get-leave-settings`, {method : "GET"});
    const result : LeaveSettingsType = await response.json() as LeaveSettingsType;
    return result
});