import { test, expect } from "@playwright/test"

test("Volunteer can login successfully", async ({ page }) => {
  await page.goto("/login")

  await expect(
    page.getByRole("heading", {
      name: "Community Relief Coordinator",
    })
  ).toBeVisible()

  await page.getByRole("combobox").selectOption("Volunteer")

  await page.getByRole("button", {
    name: "Continue",
  }).click()

  await expect(page).toHaveURL("/")
})
test("Relief Officer can login successfully", async ({ page }) => {
  await page.goto("/login")

  await page.getByRole("combobox").selectOption("Relief Officer")

  await page.getByRole("button", {
    name: "Continue",
  }).click()

  await expect(page).toHaveURL("/")
})
test("Volunteer cannot access Relief Officer pages", async ({ page }) => {
  await page.goto("/login")

  await page.getByRole("combobox").selectOption("Volunteer")

  await page.getByRole("button", {
    name: "Continue",
  }).click()

  await page.goto("/add-shelter")

  await expect(page).toHaveURL("/")
})
test("Volunteer can access Required Items", async ({ page }) => {
  await page.goto("/login")

  await page.getByRole("combobox").selectOption("Volunteer")

  await page.getByRole("button", {
    name: "Continue",
  }).click()

  await page.goto("/required-items")

  await expect(page).toHaveURL("/required-items")
})
test("Relief Officer can access Add Shelter", async ({ page }) => {
  await page.goto("/login")

  await page.getByRole("combobox").selectOption("Relief Officer")

  await page.getByRole("button", {
    name: "Continue",
  }).click()

  await page.goto("/add-shelter")

  await expect(page).toHaveURL("/add-shelter")
})
test("Relief Officer cannot access Volunteer pages", async ({ page }) => {
  await page.goto("/login")

  await page.getByRole("combobox").selectOption("Relief Officer")

  await page.getByRole("button", {
    name: "Continue",
  }).click()

  await page.goto("/required-items")

  await expect(page).toHaveURL("/")
})