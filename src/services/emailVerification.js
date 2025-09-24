import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const emailUser = process.env.email;
const emailPass = process.env.password;

export default async function sendVerificationEmail(token, email, fullname) {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });

    const verificationLink = `http://localhost:3000/verify-email?token=${token}&email=${email}`;

    const mailOptions = {
      from: `"PRIYAJIT DEBNATH" <${emailUser}>`,
      to: email,
      subject: "Verify Your Email Address",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #e0e0e0; border-radius: 8px; padding: 20px; background: #f9f9f9;">
          
          <!-- Header Logo -->
          <div style="text-align: center; margin-bottom: 20px;">
            <img src="https://i.pinimg.com/1200x/e9/b2/67/e9b2670484d31f700283b522c8237e56.jpg" alt="Company Logo" style="max-width: 180px;"/>
          </div>

          <!-- Greeting -->
          <h2 style="color: #333; text-align: center;">Welcome, ${fullname}!</h2>

          <!-- Body -->
          <p style="font-size: 15px; color: #555; line-height: 1.6;">
            Thank you for registering with us. To complete your registration, please verify your email address by clicking the button below.
          </p>

          <!-- Button -->
          <div style="text-align: center; margin: 30px 0;">
            <a href="http://localhost:5173/user/verify/${token}" target="_blank" rel="noopener noreferrer"
               style="background: #007BFF; color: #fff; text-decoration: none; padding: 12px 20px; border-radius: 5px; font-size: 16px;">
               Verify Email
            </a>
          </div>

          <!-- Security Note -->
          <p style="font-size: 13px; color: #777; line-height: 1.5;">
            If you did not sign up for this account, you can safely ignore this email.  
          </p>

          <hr style="margin: 20px 0; border: none; border-top: 1px solid #ddd;"/>

          <!-- Signature -->
          <div style="margin-top: 20px;">
            <p style="font-size: 14px; color: #444; margin-bottom: 4px;"><strong>Best regards,</strong></p>
            <p style="font-size: 14px; color: #333; margin: 0;">PRIYAJIT DEBNATH</p>
            <p style="font-size: 13px; color: #666; margin: 0;">Founder & Developer</p>
            <img src="https://i.pinimg.com/1200x/3d/45/f4/3d45f4b9221df25db1aaaf02220a97f1.jpg" alt="Digital Signature" style="margin-top: 8px;"/>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`✅ Verification email sent to ${email} and the name is ${fullname}`);
    return true;
  } catch (error) {
    console.log(`❌ Error sending email to ${email}:`, error.message);
    return false;
  }
}
