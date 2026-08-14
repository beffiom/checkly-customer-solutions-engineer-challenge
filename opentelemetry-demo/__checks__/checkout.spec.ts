import { test, expect } from '@playwright/test'

test('Full checkout to order completion', async ({ page }) => {
  await test.step('Add a product to the cart', async () => {
    await page.goto('/')
    await expect(page.locator('[data-cy="product-card"]').first()).toBeVisible()

    await page.locator('[data-cy="product-card"]').first().click()
    await page.waitForURL('**/product/**')

    const addToCart = page.waitForResponse(
      (res) => res.url().includes('/api/cart') && res.request().method() === 'POST'
    )
    await page.locator('[data-cy="product-add-to-cart"]').click()
    await addToCart

    await page.waitForURL('**/cart')
  })

  await test.step('Submit checkout with payment and shipping details', async () => {
    await page.locator('#email').fill('demo-shopper@example.com')
    await page.locator('#street_address').fill('1600 Amphitheatre Parkway')
    await page.locator('#zip_code').fill('94043')
    await page.locator('#city').fill('Mountain View')
    await page.locator('#state').fill('CA')
    await page.locator('#country').fill('United States')
    await page.locator('#credit_card_number').fill('4432-8015-6152-0454')
    await page.locator('#credit_card_expiration_month').selectOption('1')
    await page.locator('#credit_card_expiration_year').selectOption('2030')
    await page.locator('#credit_card_cvv').fill('672')

    const placeOrder = page.waitForResponse(
      (res) => res.url().includes('/api/checkout') && res.request().method() === 'POST'
    )
    await page.locator('[data-cy="checkout-place-order"]').click()
    const checkoutResponse = await placeOrder

    expect(checkoutResponse.status()).toBe(200)

    const order = await checkoutResponse.json()
    expect(order.orderId).toBeTruthy()
    expect(order.shippingTrackingId).toBeTruthy()
  })

  await test.step('Land on the order confirmation page', async () => {
    await page.waitForURL('**/cart/checkout/**')
    await expect(page.getByText('Your order is complete!')).toBeVisible()
    await expect(page.getByText("We've sent you a confirmation email.")).toBeVisible()
    await expect(page.getByText('Order ID:')).toBeVisible()
  })
})
