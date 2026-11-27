/**
 * Contact form configuration
 *
 * The form works out of the box through FormSubmit (https://formsubmit.co),
 * which forwards each message to `recipientEmail`. No account or key needed.
 *
 * One-time activation: the very first message sent from the live site makes
 * FormSubmit email an "Activate Form" link to `recipientEmail`. Click it once,
 * and every later message is delivered.
 *
 * Optional: to use Web3Forms instead, create a free access key at
 * https://web3forms.com and paste it into `web3formsAccessKey`.
 */
window.CONTACT_CONFIG = {
  recipientEmail: 'abduselammiz6@gmail.com',
  web3formsAccessKey: 'ad9d7e06-bdd9-4fcd-a6a0-af90edb5e4cb',
};
