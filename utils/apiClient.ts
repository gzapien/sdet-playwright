import { request, APIRequestContext } from "@playwright/test";
import { getAccessToken } from "../utils/auth";

export async function createApiContext(): Promise<APIRequestContext> {
  const token = await getAccessToken();

  return await request.newContext({
    baseURL: "https://reqres.in/api",
    extraHTTPHeaders: {
      //Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "x-api-key": process.env.REQRES_API_KEY!,
    },
  });
}
