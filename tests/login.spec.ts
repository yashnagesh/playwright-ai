import { test } from "@playwright/test";
import { LoginPage } from "../pages/login.page";
import { DashboardPage } from "../pages/dashboard.page";
import { USERDATA } from "../utils/env";

test.describe("OrangeHRM Login Feature -- this is changed", () => {
  test("@smoke @sanity User Login with Valid Credentials", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    // Arrange: Go to login page
    await loginPage.goto();

    // Act: Login with valid credentials
    await loginPage.login(USERDATA.ADMIN.username, USERDATA.ADMIN.password);

    // Assert: Dashboard is visible
    await dashboardPage.assertDashboardVisible();

    // Act: Logout
    await dashboardPage.logout();

    await page.close();
  });

  test("@auth User Login with Invalid Credentials", async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Arrange: Go to login page
    await loginPage.goto();

    // Act: Login with invalid credentials
    await loginPage.login("wronguser", "wrongpass");

    // Assert: Error message is displayed
    await loginPage.assertErrorMessage("Invalid credentials");

    await page.close();
  });
});
