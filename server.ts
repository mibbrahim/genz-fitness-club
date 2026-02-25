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

  // API Route for Membership Form
  app.post("/api/membership", async (req, res) => {
    const { name, email, phone, plan } = req.body;

    console.log("New Membership Request:", { name, email, phone, plan });

    // Email configuration
    // Note: In a real app, you'd use process.env.GMAIL_USER and process.env.GMAIL_PASS
    // For this demo, we'll log it and simulate success.
    
    try {
      if (process.env.GMAIL_USER && process.env.GMAIL_PASS) {
        const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: {
            user: process.env.GMAIL_USER,
            pass: process.env.GMAIL_PASS,
          },
        });

        const mailOptions = {
          from: process.env.GMAIL_USER,
          to: process.env.CONTACT_EMAIL || process.env.GMAIL_USER, // The destination email
          subject: `New Membership Request: ${name}`,
          text: `
            Name: ${name}
            Email: ${email}
            Phone: ${phone}
            Plan: ${plan}
          `,
        };

        await transporter.sendMail(mailOptions);
        console.log("Email sent successfully");
      } else {
        console.warn("Gmail credentials not found in environment variables. Skipping email send.");
      }

      res.status(200).json({ message: "Membership request received successfully!" });
    } catch (error) {
      console.error("Error sending email:", error);
      res.status(500).json({ error: "Failed to process membership request." });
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
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
