const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendVerificationEmail = async (email, name, token) => {
  const verifyUrl = `http://localhost:5000/api/auth/verify-email/${token}`;

  await transporter.sendMail({
    from: `"SAFAR Travel" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: '✈️ Verify your SAFAR account',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0f172a; color: white; border-radius: 16px; overflow: hidden;">
        
        <div style="background: linear-gradient(135deg, #0d9488, #3b82f6); padding: 40px; text-align: center;">
          <h1 style="margin: 0; font-size: 32px; font-style: italic;">✈️ Safar</h1>
          <p style="margin: 8px 0 0; opacity: 0.9;">AI Travel & Spiritual Journey Planner</p>
        </div>

        <div style="padding: 40px;">
          <h2 style="color: #5eead4;">Welcome, ${name}! 🌍</h2>
          <p style="color: #cbd5e1; line-height: 1.6;">
            Thank you for joining SAFAR. You're one step away from exploring the world with AI-powered travel planning.
          </p>
          <p style="color: #cbd5e1;">Please verify your email address by clicking the button below:</p>

          <div style="text-align: center; margin: 32px 0;">
            <a href="${verifyUrl}" 
               style="background: linear-gradient(135deg, #0d9488, #3b82f6); color: white; padding: 14px 32px; border-radius: 12px; text-decoration: none; font-weight: bold; font-size: 16px;">
              Verify Email Address
            </a>
          </div>

          <p style="color: #94a3b8; font-size: 14px;">
            This link expires in <strong>24 hours</strong>. If you didn't create an account, ignore this email.
          </p>

          <hr style="border: 1px solid #1e293b; margin: 24px 0;" />
          
          <p style="color: #64748b; font-size: 12px; text-align: center;">
            © 2024 SAFAR. Made with ❤️ for travelers.
          </p>
        </div>
      </div>
    `,
  });
};

const sendWelcomeEmail = async (email, name) => {
  await transporter.sendMail({
    from: `"SAFAR Travel" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: '🌍 Welcome to SAFAR - Your journey begins!',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0f172a; color: white; border-radius: 16px; overflow: hidden;">
        
        <div style="background: linear-gradient(135deg, #0d9488, #3b82f6); padding: 40px; text-align: center;">
          <h1 style="margin: 0; font-size: 32px; font-style: italic;">✈️ Safar</h1>
        </div>

        <div style="padding: 40px;">
          <h2 style="color: #5eead4;">You're verified, ${name}! 🎉</h2>
          <p style="color: #cbd5e1; line-height: 1.6;">
            Your account is now active. Start planning your dream trip with AI!
          </p>
          <div style="text-align: center; margin: 32px 0;">
            <a href="http://localhost:5173" 
               style="background: linear-gradient(135deg, #0d9488, #3b82f6); color: white; padding: 14px 32px; border-radius: 12px; text-decoration: none; font-weight: bold;">
              Start Exploring
            </a>
          </div>
        </div>
      </div>
    `,
  });
};

module.exports = { sendVerificationEmail, sendWelcomeEmail };