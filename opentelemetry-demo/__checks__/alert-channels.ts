import { EmailAlertChannel } from 'checkly/constructs'

export const onCallEmail = new EmailAlertChannel('on-call-email', {
  address: 'beffiom@protonmail.com',
  sslExpiry: true,
})
