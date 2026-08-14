import { test, expect } from '@playwright/test'

test('Cart persists items across reloads and can be emptied', async ({ page }) => {
  await test.step('Add a product to the cart', async () => {
    await page.goto('/')
    await page.locator('[data-cy="product-card"]').first().click()
    await page.waitForURL('**/product/**')

    const addToCart = page.waitForResponse(
      (res) => res.url().includes('/api/cart') && res.request().method() === 'POST'
    )
    await page.locator('[data-cy="product-add-to-cart"]').click()
    await addToCart

    await page.waitForURL('**/cart')
  })

  await test.step('Cart badge reflects the item that was added', async () => {
    await expect(page.locator('[data-cy="cart-item-count"]')).toBeVisible()
  })

  await test.step('Cart contents survive a full page reload', async () => {
    const cartAfterReload = page.waitForResponse(
      (res) => res.url().includes('/api/cart') && res.request().method() === 'GET'
    )
    await page.reload()
    const cart = await (await cartAfterReload).json()

    expect(cart.items?.length ?? 0).toBeGreaterThan(0)
  })

  await test.step('Emptying the cart clears it', async () => {
    await page.getByRole('button', { name: 'Empty Cart' }).click()
    await expect(page.getByText('Your shopping cart is empty!')).toBeVisible()
  })
})
