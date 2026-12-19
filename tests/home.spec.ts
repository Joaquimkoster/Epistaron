import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("new home presents a list of nine modules with a light appearance", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Explore os módulos" }),
  ).toBeVisible();
  await expect(page.locator(".module-row")).toHaveCount(9);
  await expect(page.locator(".module-row").first()).toContainText(
    "Fundamentos matemáticos",
  );
  expect(
    await page
      .locator("html")
      .evaluate((element) => getComputedStyle(element).colorScheme),
  ).toBe("light");
});

test("a module opens a second list of explanations, formulas, exercises and materials", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: /Fundamentos matemáticos/ }).click();
  await expect(page).toHaveURL(/#\/modulos\/fundamentos$/);
  await expect(
    page.getByRole("heading", { name: "Fundamentos matemáticos", exact: true }),
  ).toBeVisible();
  await expect(page.locator(".content-row")).toHaveCount(4);
  const explanations = page.getByRole("button", {
    name: /Explicações Entenda/,
  });
  await explanations.click();
  await expect(explanations).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#category-explicacoes li")).toHaveCount(4);
  await expect(page.locator("#category-explicacoes")).toContainText(
    "Números e conjuntos numéricos",
  );
  await expect(
    page.locator("#category-explicacoes .preparation-badge"),
  ).toHaveCount(4);
  await page.keyboard.press("Enter");
  await expect(explanations).toHaveAttribute("aria-expanded", "false");
  await page.goBack();
  await expect(page.locator(".module-row")).toHaveCount(9);
  await page.goForward();
  await expect(
    page.getByRole("heading", { name: "Fundamentos matemáticos", exact: true }),
  ).toBeVisible();
  await page.reload();
  await expect(page.locator(".content-row")).toHaveCount(4);
});

test("stage filters keep the heading and list in place on mobile and desktop", async ({
  page,
}) => {
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    await expect(page.locator(".module-row")).toHaveCount(9);
    await page.evaluate(() => document.fonts.ready);
    const positions = () =>
      page.evaluate(() =>
        ["#modules-heading", ".level-filters", ".module-list"].map(
          (selector) =>
            document.querySelector(selector)!.getBoundingClientRect().top,
        ),
      );
    const initial = await positions();
    for (const [filter, count] of [
      ["Base matemática", 1],
      ["Ensino médio", 5],
      ["Todos", 9],
    ] as const) {
      await page.getByRole("button", { name: filter, exact: true }).click();
      await expect(page.locator(".module-row")).toHaveCount(count);
      const current = await positions();
      current.forEach((top, index) =>
        expect(top).toBeCloseTo(initial[index], 1),
      );
    }
  }
});

test("unknown module URLs have a useful fallback", async ({ page }) => {
  await page.goto("/#/modulos/inexistente");
  await expect(
    page.getByRole("heading", { name: "Este módulo não foi encontrado." }),
  ).toBeVisible();
  await expect(page).toHaveTitle("Módulo não encontrado — Epistaron");
  await page
    .getByRole("link", { name: "Voltar aos módulos", exact: true })
    .click();
  await expect(page.locator(".module-row")).toHaveCount(9);
});

test("home and direct module URLs accept trailing slashes", async ({
  page,
}) => {
  await page.goto("/#/");
  await expect(page.locator(".module-row")).toHaveCount(9);
  await page.goto("/#/modulos/fundamentos/");
  await expect(
    page.getByRole("heading", { name: "Fundamentos matemáticos", exact: true }),
  ).toBeVisible();
  await page.reload();
  await expect(page.locator(".content-row")).toHaveCount(4);
});

test("keyboard skip link and scrolling work with hidden scrollbars", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 640 });
  await page.goto("/");
  await expect(page.locator(".module-row")).toHaveCount(9);
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Pular para o conteúdo" });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
  await expect(page).not.toHaveURL(/#main$/);
  await page.keyboard.press("PageDown");
  await expect
    .poll(() => page.evaluate(() => window.scrollY))
    .toBeGreaterThan(0);
});

test("home and module content fit mobile, tablet and desktop viewports", async ({
  page,
}) => {
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await expect(page.locator(".module-row")).toHaveCount(9);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      `home width ${width}`,
    ).toBe(true);
    await page.getByRole("link", { name: /Fundamentos matemáticos/ }).click();
    await page.getByRole("button", { name: /Explicações Entenda/ }).click();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      `module width ${width}`,
    ).toBe(true);
  }
});

test("home and module categories meet serious accessibility checks", async ({
  page,
}) => {
  for (const url of ["/", "/#/modulos/fundamentos"]) {
    await page.goto(url);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    if (url.includes("fundamentos"))
      await page.getByRole("button", { name: /Explicações Entenda/ }).click();
    const result = await new AxeBuilder({ page }).analyze();
    expect(
      result.violations
        .filter((violation) =>
          ["serious", "critical"].includes(violation.impact ?? ""),
        )
        .map((violation) => ({
          id: violation.id,
          nodes: violation.nodes.map((node) => ({
            target: node.target,
            reason: node.failureSummary,
          })),
        })),
    ).toEqual([]);
  }
});
