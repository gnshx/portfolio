import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { projects } from "../content/projects";

test("searches and filters the project archive", async ({ page }) => {
  await page.goto("/projects");
  const search = page.getByRole("searchbox", { name: "Search projects" });
  const filter = page.getByLabel("Filter by role");
  await search.fill("fairlab");
  await expect(page.getByRole("status")).toHaveText("1 project");
  await filter.selectOption("ML Research");
  await expect(page.getByRole("status")).toHaveText("0 projects");
  await filter.selectOption("Distributed Systems");
  await page.getByRole("link", { name: "Case study" }).click();
  await expect(page.getByRole("heading", { name: "FairLab", exact: true })).toBeVisible();
  await expect(page.locator("meter")).toHaveCount(2);
});

test("navigates with the keyboard and downloads the PDFs", async ({ page, request }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.getByRole("navigation").getByRole("link", { name: "Résumé" }).click();
  await expect(page).toHaveURL("/resume");
  const links = await page.getByRole("link", { name: /Download PDF for.*résumé/ }).all();
  expect(links).toHaveLength(3);
  for (const link of links) {
    const href = await link.getAttribute("href");
    const response = await request.get(href!);
    expect(response.ok()).toBeTruthy();
    expect((await response.body()).subarray(0, 5).toString()).toBe("%PDF-");
  }
  const download = page.waitForEvent("download");
  await links[0].click();
  expect((await download).suggestedFilename()).toBe("software-engineering.pdf");
});

for (const path of ["/", "/projects", "/research", "/writing", "/resume", ...projects.map(project => `/projects/${project.slug}`)]) {
  test(`checks accessibility and responsive layout for ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole("main").getByRole("heading", { level: 1 })).toBeVisible();
    for (const width of [320, 375, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 950 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    expect(results.violations).toEqual([]);
  });
}
