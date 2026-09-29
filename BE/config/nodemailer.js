import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "smtp-relay.brevo.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,      // must be "apikey"
    pass: process.env.SMTP_PASSWORD,  // xsmtpsib-...
  },
});

// transporter.verify((error, success) => {
//   if (error) {
//     console.error("SMTP VERIFY FAILED ❌", error);
//   } else {
//     console.log("SMTP READY ✅");
//   }
// });

export default transporter;
