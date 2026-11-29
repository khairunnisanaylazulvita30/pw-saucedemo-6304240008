import { test, expect, PASSWORD } from './fixtures.js';

const users = ['standard_user', 'problem_user'];

test.describe('Pengujian Standard User dan Problem User', () => {
  for (const username of users) {
    test(`urutkan harga dan checkout - ${username}`, async ({
      page, loginPage, inventoryPage, cartPage, checkoutPage,
    }) => {

      // Problem User memang diharapkan menemukan bug.
      test.fail(
        username === 'problem_user',
        'Problem User diharapkan mengalami kegagalan karena bug pada aplikasi.'
      );

      // Login menggunakan user yang sedang diuji.
      await loginPage.goto();
      await loginPage.login(username, PASSWORD);

      // Urutkan produk dari harga termurah.
      await inventoryPage.sortBy('lohi');

      const teks = await inventoryPage.itemPrices.allTextContents();
      const harga = teks.map((t) => parseFloat(t.replace('$', '')));
      const urut = [...harga].sort((a, b) => a - b);

      // Soft assertion agar proses checkout tetap dilanjutkan
      // meskipun urutan harga tidak sesuai.
      expect.soft(harga).toEqual(urut);

      // Tambahkan produk dan lanjutkan checkout.
      await inventoryPage.addToCart('Sauce Labs Backpack');
      await inventoryPage.openCart();
      await cartPage.checkout();

      // Isi informasi checkout sampai halaman Overview.
      await checkoutPage.fillInformation({
        firstName: 'Budi',
        lastName: 'Santoso',
        postalCode: '28711',
      });

      await expect(page).toHaveURL(/checkout-step-two\.html/);
      await expect(page.getByText('Checkout: Overview')).toBeVisible();
    });
  }
});
