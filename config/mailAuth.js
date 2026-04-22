import nodemsile from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const transporter = nodemsile.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_ID,
    pass: process.env.EMAIL_PASS
  }
});

export default transporter;