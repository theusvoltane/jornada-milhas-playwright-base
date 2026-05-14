import test, {expect} from "@playwright/test";

test.describe("Visitar a página inicial", () => {
  test("Deve visitar a página inicial", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle("Jornada Milhas");

    //const tituloPassagens = page.getByRole("heading", { name: "Passagens" });
    //await expect(tituloPassagens).toBeVisible();

    const tituloPassagens = page.getByTestId('titulo-passagens');
    await expect(tituloPassagens).toBeVisible();
  });
});
