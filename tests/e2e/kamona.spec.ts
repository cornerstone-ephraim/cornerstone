import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/projects/kamona-ui");
});

test("updates password requirements and toggles visibility", async ({
  page,
}) => {
  const demo = page.locator("#password");
  const password = demo.getByLabel("Sample password");
  await password.fill("Example8");
  await expect(demo.getByRole("status")).toHaveText("3 of 3 requirements met");
  await demo.getByLabel("Show hints inline").check();
  await expect(demo.getByText(/At least eight characters ·/)).toBeVisible();
  await demo.getByRole("button", { name: "Show" }).click();
  await expect(password).toHaveAttribute("type", "text");
  await demo.getByRole("button", { name: "Hide" }).click();
  await expect(password).toHaveAttribute("type", "password");
  await demo.getByLabel("Field state").selectOption("Error");
  await expect(password).toHaveAttribute("aria-invalid", "true");
  await expect(password).toHaveAccessibleDescription(
    /this password needs to be changed/,
  );
  await demo.getByLabel("Field state").selectOption("Disabled");
  await expect(password).toBeDisabled();
  await expect(demo.getByRole("button", { name: "Show" })).toBeDisabled();
});

test("coordinates PIN typing, keyboard navigation, paste and submission", async ({
  page,
}) => {
  const demo = page.locator("#pin");
  const digit = (index: number) => demo.getByLabel(`Digit ${index} of 4`);
  await digit(1).fill("1");
  await expect(digit(2)).toBeFocused();
  await page.keyboard.press("Backspace");
  await expect(digit(1)).toBeFocused();
  await expect(digit(1)).toHaveValue("");
  await demo.getByRole("button", { name: "Submit sample" }).click();
  await expect(demo.getByRole("status")).toHaveText(
    "Enter every digit before submitting.",
  );
  await expect(digit(1)).toBeFocused();
  await expect(digit(1)).toHaveAttribute("aria-invalid", "true");

  await digit(1).evaluate((field) => {
    const clipboardData = new DataTransfer();
    clipboardData.setData("text/plain", "1234");
    field.dispatchEvent(
      new ClipboardEvent("paste", {
        bubbles: true,
        cancelable: true,
        clipboardData,
      }),
    );
  });
  for (let index = 1; index <= 4; index++) {
    await expect(digit(index)).toHaveValue(String(index));
  }
  await expect(digit(4)).toBeFocused();
  await demo.getByRole("button", { name: "Submit sample" }).click();
  await expect(demo.getByRole("status")).toHaveText("Sample PIN submitted.");
});

test("operates the lists and image states on a narrow viewport", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 }).locator("..")).toHaveCSS(
    "opacity",
    "1",
  );
  const actions = page.locator("#actions");
  await actions.getByRole("radio", { name: /Guides/ }).press("Space");
  await expect(actions.getByRole("status")).toHaveText("Selected: Guides");
  await actions.getByLabel("Allow multiple selections").check();
  await actions.getByRole("checkbox", { name: /Patterns/ }).check();
  await expect(actions.getByRole("status")).toHaveText(
    "Selected: Guides, Patterns",
  );
  await actions.getByLabel("Allow multiple selections").uncheck();
  await expect(actions.getByRole("status")).toHaveText("Selected: Guides");

  const cards = page.locator("#cards");
  const firstCard = cards
    .getByRole("list", { name: "Sample resource cards" })
    .getByRole("listitem")
    .first();
  await expect(firstCard).toHaveCSS("flex-direction", "row");
  await cards.getByLabel("Card layout").selectOption("Vertical");
  await expect(firstCard).toHaveCSS("flex-direction", "column");
  await cards.getByLabel("Card display").selectOption("Icon only");
  await expect(cards.getByText("Usage notes")).toHaveCount(0);
  const image = page.locator("#image");
  await image.getByRole("button", { name: "Loading" }).click();
  await expect(image.getByRole("status")).toContainText("Loading");
  await image.getByRole("button", { name: "Fallback" }).click();
  await expect(image.getByRole("status")).toContainText("Image unavailable");
  await image.getByRole("button", { name: "Success" }).click();
  await expect(image.getByRole("img")).toBeVisible();
  await image.getByLabel("Image fit").selectOption("Contain");
  await expect(image.getByRole("img")).toHaveCSS("object-fit", "contain");
  await image.getByLabel("Image alignment").selectOption("Top");
  await expect(image.getByRole("img")).toHaveCSS("object-position", "50% 0%");

  await page.locator("#pin").getByLabel("PIN length").selectOption("8");
  await expect(page.locator("#pin").getByRole("textbox")).toHaveCount(8);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(375);
});

test("lists the case study and exposes project metadata", async ({ page }) => {
  await expect(page).toHaveTitle(/Kamona UI V2 Design System/);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    /kamona-ui\.png$/,
  );
  await expect(
    page.getByRole("link", { name: /Kelvar Industries/ }),
  ).toHaveAttribute("href", "/projects/kelvar-industries");
  for (const route of ["/", "/projects"]) {
    await page.goto(route);
    await expect(
      page.locator('a[href="/projects/kamona-ui"]').first(),
    ).toBeAttached();
  }
});

test("keeps the contact content readable with motion enabled", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 375, height: 812 });
  const heading = page.getByRole("heading", {
    name: "Let’s build something meaningful.",
  });
  await heading.scrollIntoViewIfNeeded();
  await expect(heading).toBeInViewport();
  await expect(heading.locator("..")).toHaveCSS("opacity", "1");
  await expect(heading.locator("..")).toHaveCSS("filter", "none");
});
