import { UrlAssertionBuilder, UrlMonitor } from 'checkly/constructs'

new UrlMonitor('astronomy-shop-homepage', {
  name: 'Astronomy Shop - Homepage',
  activated: true,
  maxResponseTime: 10000,
  degradedResponseTime: 5000,
  request: {
    url: 'http://frontend-proxy:8080/',
    followRedirects: true,
    assertions: [
      UrlAssertionBuilder.statusCode().equals(200),
    ],
  },
})
