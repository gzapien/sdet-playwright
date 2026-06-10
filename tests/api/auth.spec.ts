import { test, expect } from "@playwright/test";
import users from "../../data/users.json";

users.forEach(({ userId, name, email }) => {
  test(`Validate user ${name}`, async ({ request }) => {
    const response = await request.get(
      `https://jsonplaceholder.typicode.com/users/${userId}`
    );
    expect(response.status()).toBe(200);
    expect(response.status()).toBeTruthy();
    
    const body = await response.json();

    expect(body.name).toBe(name);
    expect(body.email).toBe(email);
});
});