import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-memory store for OTPs (Email -> OTP)
  const otpStore = new Map<string, string>();

  // API Route to send OTP
  app.post("/api/send-otp", async (req, res) => {
    const { email, senderEmail: clientSenderEmail } = req.body;

    if (!email) {
      return res.status(400).json({ error: "Email is required" });
    }

    // Use client-provided sender email or environment variable
    const senderEmail = clientSenderEmail || process.env.SENDER_EMAIL;
    const appPassword = process.env.EMAIL_APP_PASSWORD;

    // Generate a 4-digit OTP
    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    otpStore.set(email, otp);

    // Configure Nodemailer
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: senderEmail,
        pass: appPassword,
      },
    });

    const mailOptions = {
      from: `"Zest Delivery" <${senderEmail}>`,
      to: email,
      subject: "Your Zest Verification Code",
      text: `Your OTP for Zest is: ${otp}. It will expire in 10 minutes.`,
      html: `
        <div style="font-family: sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 10px; max-width: 500px; margin: auto;">
          <h2 style="color: #ff5a00; text-align: center;">ZEST</h2>
          <p>Hello,</p>
          <p>Your verification code for Zest is:</p>
          <div style="background: #f4f4f4; padding: 20px; text-align: center; font-size: 32px; font-weight: bold; letter-spacing: 10px; border-radius: 5px;">
            ${otp}
          </div>
          <p style="color: #666; font-size: 12px; margin-top: 20px;">
            If you didn't request this code, please ignore this email.
          </p>
        </div>
      `,
    };

    try {
      if (!process.env.SENDER_EMAIL || !process.env.EMAIL_APP_PASSWORD) {
        console.error("Email credentials not configured in environment variables.");
        // For demo purposes, if not configured, we'll still "succeed" but log the OTP
        console.log(`[DEMO MODE] OTP for ${email}: ${otp}`);
        return res.json({ 
          success: true, 
          message: "OTP sent (Demo Mode: Check server logs)",
          demo: true 
        });
      }

      await transporter.sendMail(mailOptions);
      console.log(`OTP sent to ${email}`);
      res.json({ success: true, message: "OTP sent successfully" });
    } catch (error) {
      console.error("Error sending email:", error);
      res.status(500).json({ error: "Failed to send OTP" });
    }
  });

  // API Route to verify OTP
  app.post("/api/verify-otp", (req, res) => {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({ error: "Email and OTP are required" });
    }

    const storedOtp = otpStore.get(email);

    if (storedOtp === otp) {
      otpStore.delete(email); // Clear OTP after successful verification
      res.json({ success: true, message: "OTP verified successfully" });
    } else {
      res.status(400).json({ error: "Invalid OTP" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
