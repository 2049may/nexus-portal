import nodemailer from "nodemailer";

export const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.MAIL_ADDRESS,
        pass: process.env.MAIL_PASS,
    },
});

export const SendMail = async (to: string, subject: string, text: string) => {
    const mailOptions = {
        from: process.env.MAIL_ADDRESS,
        to,
        subject,
        text,
    };

    try {
        const success = await transporter.sendMail(mailOptions);
        console.log("Email sent successfully:", success.messageId);
        return { success };
    } catch (error) {
        console.error("Nodemailer error:", error);
        return { error };
    }
};
