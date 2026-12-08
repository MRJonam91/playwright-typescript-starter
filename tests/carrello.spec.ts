import { expect, test } from '@playwright/test';

test('aggiungere due copie aggiorna il carrello', async ({ page }) => {
  await page.goto('/');

  const cart = page.getByRole('status');
  const addToCart = page.getByRole('button', { name: 'Aggiungi al carrello' });

  await expect(cart).toHaveText('Articoli nel carrello: 0');
  await addToCart.click();
  await expect(cart).toHaveText('Articoli nel carrello: 1');
  await addToCart.click();
  await expect(cart).toHaveText('Articoli nel carrello: 2');
});
