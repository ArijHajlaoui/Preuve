import { Given, When, Then } from '@cucumber/cucumber';
import { chromium, Browser, Page } from '@playwright/test';
import * as path from 'path';
import * as fs from 'fs';

let browser: Browser;
let page: Page;

const SCREENSHOTS_DIR = path.join(process.cwd(), 'screenshots');

Given('I open the application {string}', async (APP_URL: string) => {
  browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  page = await context.newPage();
  await page.goto(APP_URL);
});

When('I enter username {string} and password {string}', async (username: string, password: string) => {
  await page.fill('#username', username);
  await page.fill('#password', password);
});

When('I click the login button', async () => {
  await page.click('button[type="submit"]');
});

Then('I should be logged in successfully', async () => {
  await page.waitForSelector('.flash.success', { timeout: 5000 });
  const message = await page.textContent('.flash.success');
  if (!message || !message.includes('You logged into a secure area')) {
    throw new Error(`Login failed. Message: ${message}`);
  }
});

Then('a screenshot is taken', async () => {
  if (!fs.existsSync(SCREENSHOTS_DIR)) {
    fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });
  }
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const screenshotPath = path.join(SCREENSHOTS_DIR, `login-success-${timestamp}.png`);
  await page.screenshot({ path: screenshotPath, fullPage: true });
  console.log(`Screenshot saved: ${screenshotPath}`);
  await browser.close();
});
