import { createServerFn } from "@tanstack/react-start";
import { checkUserSession } from "#/server/user.session";
export const getSession = createServerFn({
  method: "GET",
}).handler(async () => {
  return await checkUserSession();
});