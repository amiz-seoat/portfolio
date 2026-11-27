/**
 * Contact form configuration
 *
 * By default the form posts to this site's /api/contact function
 * (api/contact.js), which forwards messages to FormSubmit. The FormSubmit
 * form is activated for https://portfolio-beta-opal-43.vercel.app, and the
 * function sends as that address, so it works on every domain of this site.
 *
 * Optional: to use Web3Forms instead, create a free access key at
 * https://web3forms.com and paste it into `web3formsAccessKey`.
 */
window.CONTACT_CONFIG = {
  recipientEmail: 'abduselammiz6@gmail.com',
  web3formsAccessKey: '',
};
