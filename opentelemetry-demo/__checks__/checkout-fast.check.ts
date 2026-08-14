import { ApiCheck, AssertionBuilder } from 'checkly/constructs'

/* Fast, API-level equivalent of checkout.spec.ts for live-demo triggering:
 * same POST /api/cart -> POST /api/checkout path, no browser, so it runs in
 * well under checkout.spec.ts's ~30-45s. checkout.spec.ts remains the
 * thorough, real-UI browser check that runs on the normal schedule. */
new ApiCheck('checkout-fast', {
  name: 'Checkout (fast, API-only)',
  activated: true,
  setupScript: {
    entrypoint: './checkout-fast-setup.ts',
  },
  request: {
    url: 'http://frontend-proxy:8080/api/checkout',
    method: 'POST',
    headers: [
      { key: 'Content-Type', value: 'application/json' },
    ],
    assertions: [
      AssertionBuilder.statusCode().equals(200),
      AssertionBuilder.jsonBody('$.orderId').isNotNull(),
    ],
  },
})
