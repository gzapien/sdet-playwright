import { request, APIRequestContext } from "@playwright/test";

export async function getAccessToken() {
  //console.log('REQRES_API_KEY:', process.env.REQRES_API_KEY);

  if (!process.env.REQRES_API_KEY) {
    throw new Error("REQRES_API_KEY is not defined");
  }

  const apiContext = await request.newContext();

  const response = await apiContext.post("https://reqres.in/api/login", {
    headers: {
      "x-api-key": process.env.REQRES_API_KEY,
    },
    data: {
      email: "eve.holt@reqres.in",
      password: "cityslicka",
    },
  });

  if (!response.ok()) {
    throw new Error(
      `Authentication failed: ${response.status()} - ${await response.text()}`,
    );
  }

  const body = await response.json();
  return body.token;
}
