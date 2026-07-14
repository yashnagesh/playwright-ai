import { test } from "@playwright/test";
import { AuthApi } from "../utils/apiRequests/Auth.apiRequests";
import { baseNewUser } from "~/data/api/user.data";

test.describe("Auth API", () => {
  test("@api @auth Register a new user via api", async ({ request }) => {
    // Arrange
    const authApi = new AuthApi(request);
    const userData = await baseNewUser();

    // Act
    const response = await authApi.register(userData);

    // Assert
    await authApi.assertUserRegistered(response, userData.email);
  });
});
