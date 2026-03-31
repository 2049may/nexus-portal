import { Router } from "express";
import nodemailer from "nodemailer";

const router = Router();

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.MAIL_ADDRESS,
        pass: process.env.MAIL_PASS,
    },
});

router.post("/send-email", async (req, res) => {
    const { to, subject, text } = req.body;

    const mailOptions = {
        from: process.env.MAIL_ADDRESS,
        to,
        subject,
        text,
    };

    transporter.sendMail(mailOptions, (error, success) => {
        if (error) {
            console.log(error);
            return res.status(500).send({
                message: "failed to send email",
            });
        } else {
            console.log(success);
            return res.status(200).send({
                message: "email sent",
            });
        }
    });
});

export default router;
