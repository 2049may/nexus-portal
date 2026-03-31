import { Router } from "express";
import { SendMail, transporter } from "./mail.service";

const router = Router();

router.post("/send-email", async (req, res) => {
    const { to, subject, text } = req.body;

    const response = await SendMail(to, subject, text);

    if (response.error) {
        console.log(response.error);
        return res.status(500).send({
            message: "failed to send email",
        });
    } else {
        console.log(response.success);
        return res.status(200).send({
            message: "email sent",
        });
    }
});

export default router;
