const login = async ({ page }) => {
  // await page.goto("http://localhost:3000/terminal/asd");
  // await page.goto("http://localhost:3000/login");
  // await page.getByLabel("Open").click();
  // await page.getByRole("option", { name: "admin" }).click();
  // await page.getByPlaceholder("Password").click();
  // await page.getByPlaceholder("Password").fill("pharmapro");
  // await page.getByPlaceholder("Retailer Code").click();
  // await page.getByPlaceholder("Retailer Code").fill("MAHESH");
  // await page.getByRole("button", { name: "Login Enter" }).click();
  await page.goto("http://localhost:3000/terminal/devp");
  await page.goto("http://localhost:3000/login");
  await page.getByLabel("Username").fill("ad");
  await page.getByRole("combobox", { name: "Username" }).press("Enter");
  await page.getByLabel("Username").press("Tab");
  await page.getByPlaceholder("Password").fill("pharmapro");
  await page.getByPlaceholder("Password").press("Enter");
  await page.getByPlaceholder("Retailer Code").fill("RET01");
  await page.getByPlaceholder("Retailer Code").press("Enter");
};

export { login };
