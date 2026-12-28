import { expect, test, type Page } from '@playwright/test';

/** Every address the page asks for: mail must not make it call anyone. */
let requests: string[];

test.beforeEach(async ({ page }) => {
  requests = [];
  page.on('request', (request) => requests.push(request.url()));
  await page.goto('/');
});

const messages = (page: Page) => page.getByRole('region', { name: 'Messages' });
const open = (page: Page, subject: string) => messages(page).getByRole('button', { name: subject }).click();
const body = (page: Page) => page.frameLocator('iframe[title="Message"]');
const offSite = () => requests.filter((url) => !url.startsWith('http://localhost:4173/') && !url.startsWith('data:'));

test('blocks remote images and tracking pixels', async ({ page }) => {
  await open(page, 'Five quiet novels');
  await expect(body(page).getByRole('heading', { name: 'Five quiet novels for long evenings' })).toBeVisible();
  await expect(page.getByText('Remote images blocked: 2')).toBeVisible();
  await expect(body(page).locator('img[src]')).toHaveCount(0);
  expect(offSite()).toEqual([]);
});

test('flags a deceptive link and shows where it really goes', async ({ page }) => {
  await open(page, 'Unusual sign-in');
  await body(page).getByRole('link').click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('alert')).toContainText('different address');
  await expect(dialog).toContainText('https://paperkite.example.session-check.test/verify');
  await dialog.getByRole('button', { name: 'Cancel' }).click();
  await expect(dialog).toBeHidden();
  expect(offSite()).toEqual([]);
});

test('shows new mail as it arrives', async ({ page }) => {
  await expect(page.getByRole('status')).toHaveText('New message from Nora Quill', { timeout: 15_000 });
  await expect(messages(page).getByRole('button', { name: 'Are we still on for Thursday?' })).toBeVisible();
});

test('composes a message and finds it in Sent', async ({ page }) => {
  await page.getByRole('button', { name: 'Compose' }).click();
  await page.getByRole('button', { name: 'Send' }).click();
  await expect(page.getByRole('alert')).toHaveText('Write at least one valid address.');
  await page.getByLabel('To', { exact: true }).fill('nora@harborpine.example');
  await page.getByLabel('Subject').fill('Thursday works');
  await page.getByRole('textbox', { name: 'Message' }).fill('See you then.');
  await page.getByRole('button', { name: 'Send' }).click();
  await page.getByRole('navigation').getByRole('button', { name: 'Sent' }).click();
  await expect(messages(page).getByRole('button', { name: 'Thursday works' })).toBeVisible();
});

test.describe('in Spanish', () => {
  test.use({ locale: 'es-ES' });

  test('translates the interface', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Redactar' })).toBeVisible();
    await expect(page.getByRole('navigation').getByRole('button', { name: 'Bandeja de entrada' })).toBeVisible();
  });
});
