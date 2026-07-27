// middleware/confirmationEmail.js
// Stub middleware that would send confirmation email after user registration.
// In production, plug in nodemailer or any email provider SDK.
export default async function confirmationEmail(req, res, next) {
  // Example: when creating user, set res.locals.sendConfirmation = { to, subject, html }
  if (res.locals && res.locals.sendConfirmation) {
    try {
      console.log('Confirmation email stub:', res.locals.sendConfirmation);
      // TODO: integrate nodemailer here
    } catch (e) {
      console.error('email error', e);
    }
  }
  next();
}
