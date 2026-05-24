import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const SendMail = async (to: string, subject: string, text: string) => {
    try {
        const { data, error } = await resend.emails.send({
            from: "Nexus Portal <noreply@nexus-portal.dev>",
            to,
            subject,
            text,
        });

        if (error) {
            console.error("Resend error:", error);
            return { error };
        }

        console.log("Email sent successfully:", to);
        return { success: data };
    } catch (error) {
        console.error("Resend error:", error);
        return { error };
    }
};
