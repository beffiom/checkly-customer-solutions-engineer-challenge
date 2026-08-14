import { PrivateLocation } from 'checkly/constructs'

export const localDemoLocation = new PrivateLocation('local-demo-location', {
  name: 'Local Demo Machine',
  slugName: 'local-demo-machine',
  icon: 'location',
})
