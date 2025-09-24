const nodemailer = require("nodemailer");

const sendResetEmail = async (email, otp) => {
  try {
    // Create a transporter using Gmail
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      tls: {
        rejectUnauthorized: false, // Only use this in development
      },
    });

    // Verify transporter configuration
    await transporter.verify();

    const mailOptions = {
      from: {
        name: "CryCare Support",
        address: process.env.EMAIL_USER,
      },
      to: email,
      subject: "Password Reset OTP - CryCare",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #f8f9fa; padding: 20px; border-radius: 5px;">
            <h2 style="color: #333; text-align: center;">Password Reset OTP</h2>
            <p style="color: #666;">Hello,</p>
            <p style="color: #666;">We received a request to reset your password for your CryCare account. Use the following OTP to reset your password:</p>
            <div style="text-align: center; margin: 30px 0;">
              <div style="background-color: #007bff; color: white; padding: 12px 24px; border-radius: 5px; display: inline-block; font-size: 24px; letter-spacing: 5px;">
                ${otp}
              </div>
            </div>
            <p style="color: #666;">If you didn't request this password reset, you can safely ignore this email.</p>
            <p style="color: #666;">This OTP will expire in 10 minutes for security reasons.</p>
          </div>
        </div>
      `,
    };

    // Send email
    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent successfully:", info.messageId);
    return true;
  } catch (error) {
    console.error("Error sending reset email:", error);
    if (error.code === "EAUTH") {
      throw new Error(
        "Email authentication failed. Please check your email credentials."
      );
    } else if (error.code === "ESOCKET") {
      throw new Error(
        "Network error while sending email. Please check your internet connection."
      );
    } else {
      throw new Error(`Failed to send reset password email: ${error.message}`);
    }
  }
};

module.exports = sendResetEmail;
