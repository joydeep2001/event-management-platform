require('dotenv').config();
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const sendEventRegistrationEmail = async (userEmail, eventTitle, eventDate) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: userEmail,
    subject: `Registration Confirmed: ${eventTitle}`,
    html: `
      <h2>Event Registration Successful!</h2>
      <p>You have successfully registered for the following event:</p>
      <h3>${eventTitle}</h3>
      <p><strong>Date:</strong> ${new Date(eventDate).toLocaleString()}</p>
      <p>We look forward to seeing you there!</p>
    `
  };

  // In development, we'll just log instead of actually sending
  if (process.env.NODE_ENV === 'test') {
    console.log('Email would be sent:', mailOptions);
    return { success: true, message: 'Email logged (test mode)' };
  }

  await transporter.sendMail(mailOptions);
  return { success: true, message: 'Email sent successfully' };
};

module.exports = { sendEventRegistrationEmail };
