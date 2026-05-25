import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginpage';
import { url, email, password } from '../utils/envConfig';


test('test login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await page.goto(url);
  await page.locator("//div[@id='nav-link-accountList']//a[contains(@class,'nav-progressive-attribute')]").click();
  await page.locator("#ap_email_login").fill(email);
  await page.locator('.a-button-input').click();
  await page.locator("#ap_password").fill(password);
  await page.locator('//input[@id="signInSubmit"]').click();
  await expect(page).toHaveURL('https://www.amazon.ie/?ref_=nav_ya_signin');
});
  
