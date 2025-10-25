import { test, expect } from '@playwright/test';

test.describe('Navigating to the page', () => {
    let loginForm;

    // Go to the starting url before each test.
  test.beforeEach(async ({ page }) => {
    await page.goto('https://bugbank.netlify.app/', { waitUntil: 'load' });

    loginForm = page.locator('form.eTrcYr');

  });
  

test('Locator Practise By attribute', async ({ page }) => {
   
  // By attribute (name)
  await expect(loginForm.locator('input[name="email"]')).toBeVisible();
  await expect(loginForm.locator('input[name="password"]')).toBeVisible();

});


test('Locator Practise By Placeholder', async ({ page }) => {
            // By placeholder
     await expect(loginForm.getByPlaceholder('Informe seu e-mail')).toBeVisible();
     await expect(loginForm.getByPlaceholder('Informe sua senha')).toBeVisible();

});

test('Locator Practise By class', async ({ page }) => {

      // By class 
  await expect(loginForm.locator('.input__default[type="email"]')).toBeVisible();
  await expect(loginForm.locator('.input__default[type="password"]')).toBeVisible();

});

test('Locator Practise By Xpath', async ({ page }) => {

      // By XPath 
  const emailField = loginForm.locator('//input[@name="email"]');
  const passwordField = loginForm.locator('//input[@name="password"]');
  await expect(emailField).toBeVisible();
  await expect(passwordField).toBeVisible();

});


test('Locator Practise By Text', async ({ page }) =>{   
  //  By text
  await expect(page.getByText('Acessar')).toBeVisible();
  await expect(page.getByText('Registrar')).toBeVisible();
});


test('Locator Practise By role', async ({ page }) => {
      //  By role
  await expect(page.getByRole('button', { name: 'Acessar' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Registrar' })).toBeVisible();
});


});

//putting everything in a single test

test('Practising Locator General', async ({ page }) => {

  await page.goto('https://bugbank.netlify.app/', { waitUntil: 'load' });

const loginForm = page.locator('form.eTrcYr');

  // By attribute (name)
  await expect(loginForm.locator('input[name="email"]')).toBeVisible();
  await expect(loginForm.locator('input[name="password"]')).toBeVisible();

  // By placeholder
  await expect(loginForm.getByPlaceholder('Informe seu e-mail')).toBeVisible();
  await expect(loginForm.getByPlaceholder('Informe sua senha')).toBeVisible();

  // By class 
  await expect(loginForm.locator('.input__default[type="email"]')).toBeVisible();
  await expect(loginForm.locator('.input__default[type="password"]')).toBeVisible();

  // By XPath 
  const emailField = loginForm.locator('//input[@name="email"]');
  const passwordField = loginForm.locator('//input[@name="password"]');
  await expect(emailField).toBeVisible();
  await expect(passwordField).toBeVisible();

  //  By text
  await expect(page.getByText('Acessar')).toBeVisible();
  await expect(page.getByText('Registrar')).toBeVisible();

  //  By role
  await expect(page.getByRole('button', { name: 'Acessar' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Registrar' })).toBeVisible();

});