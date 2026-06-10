import { test, expect } from "@playwright/test";
import Ajv from "ajv";

import { createApiContext } from "../../utils/apiClient";
import { userSchema } from "../../schemas/user.schema";

import { getAccessToken } from "../../utils/auth";

const ajv = new Ajv();
const validateUser = ajv.compile(userSchema);

let token: string;

test.beforeAll(async () => {
  token = await getAccessToken();
});

/*test.afterAll(async () => {
  //
});*/

test("GET users", async () => {
  const api = await createApiContext();

  const response = await api.get("/api/users?page=2");

  expect(response.ok()).toBeTruthy(); //Ensures that value is true in a boolean context, anything but false
  expect(response.status()).toBe(200); //Check Status Code
});

test.describe("Users API Suite", () => {
  test("GET single user", async () => {
    const api = await createApiContext();

    const response = await api.get("/api/users/1");
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toHaveProperty("data");

    const valid = validateUser(body.data);
    expect(valid).toBe(true);
  });

  test("CREATE user", async () => {
    const createUserPayload = {
      name: "German",
      email: "german@test.com",
    };

    const api = await createApiContext();

    const response = await api.post("/api/users", {
      data: createUserPayload,
    });

    expect(response.status()).toBe(201);
  });

  test("UPDATE user", async () => {
    const api = await createApiContext();

    const response = await api.put("/api/users/1", {
      data: {
        name: "Updated User",
      },
    });

    expect(response.status()).toBe(200);
  });

  test("DELETE user", async () => {
    const api = await createApiContext();

    const response = await api.delete("/api/users/1");

    expect(response.status()).toBe(204);
  });
});
