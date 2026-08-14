import axios from 'axios'

const userId = `checkly-fast-${Date.now()}-${Math.random().toString(36).slice(2)}`

await axios.post('http://frontend-proxy:8080/api/cart', {
  userId,
  item: { productId: '0PUK6V6EV0', quantity: 1 },
})

request.body = JSON.stringify({
  userId,
  userCurrency: 'USD',
  address: {
    streetAddress: '1600 Amphitheatre Parkway',
    zipCode: '94043',
    city: 'Mountain View',
    state: 'CA',
    country: 'United States',
  },
  email: 'demo-shopper@example.com',
  creditCard: {
    creditCardNumber: '4432-8015-6152-0454',
    creditCardExpirationMonth: 1,
    creditCardExpirationYear: 2030,
    creditCardCvv: 672,
  },
})
