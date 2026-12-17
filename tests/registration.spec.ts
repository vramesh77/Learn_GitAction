import { expect, test } from '@playwright/test';

test('shows a validation error when registration passwords do not match', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');
  await page.getByRole('link', { name: 'Register' }).click();

  await page.getByRole('radio', { name: 'Male', exact: true }).check();
  await page.getByRole('textbox', { name: 'First name:' }).fill('Veera');
  await page.getByRole('textbox', { name: 'Last name:' }).fill('Ramesh');
  await page.getByRole('textbox', { name: 'Email:' }).fill('abc123@gmail.com');
  await page.getByRole('textbox', { name: 'Password:', exact: true }).fill('veera@123');
  await page.getByRole('textbox', { name: 'Confirm password:' }).fill('veera123');

  await page.getByRole('button', { name: 'Register' }).click();

  await expect(
    page.getByText('The password and confirmation password do not match.')
  ).toBeVisible();
});