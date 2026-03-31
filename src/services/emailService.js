const nodemailer = require('nodemailer');

let transporter = null;
if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
  transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  });
}

async function sendEmail(to, subject, text, html) {
  if (!transporter) {
    console.log('No email transport configured. Email content:');
    console.log({ to, subject, text, html });
    return;
  }
  await transporter.sendMail({ from: process.env.EMAIL_USER, to, subject, text, html });
}

module.exports = { sendEmail };
