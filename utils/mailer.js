import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: false,
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
});
export async function sendApplicationConfirmation(toEmail, applicantName, jobTitle) {
  return transporter.sendMail({
    from: `"Job Portal" <${process.env.SMTP_USER}>`,
    to: toEmail,
    subject: `Application received for ${jobTitle}`,
    text: `Hi ${applicantName},\n\nThanks for applying to ${jobTitle}. We received your application.`,
    html: `<p>Hi <strong>${applicantName}</strong>,</p><p>Thanks for applying to <strong>${jobTitle}</strong>. We received your application.</p>`
  });
}
