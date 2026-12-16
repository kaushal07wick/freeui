import type { Page } from "@playwright/test";

export async function pickOption(page: Page, field: string, name: string | RegExp) {
  await page.getByRole("combobox", { name: field, exact: true }).click();
  await page.getByRole("listbox", { name: field, exact: true }).getByRole("option", { name, exact: true }).click();
}
