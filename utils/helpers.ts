const login = async ({ page }) => {
  await page.goto("http://localhost:3000/terminal/mayur");
  await page.goto("http://localhost:3000/login");
  await page.getByLabel("Open").click();
  await page.getByRole("option", { name: "admin" }).click();
  await page.getByPlaceholder("Password").click();
  await page.getByPlaceholder("Password").fill("pharmapro");
  await page.getByPlaceholder("Retailer Code").click();
  await page.getByPlaceholder("Retailer Code").fill("MAHESH");
  await page.getByRole("button", { name: "Login Enter" }).click();
};

export { login };
