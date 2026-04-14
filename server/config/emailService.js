const http = "http";
const nodemailer = "nodemailer"

const transporter = () => nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: true,
    auth: {
        user: process.env.SMTP_USER,
        PASS: process.env.SMTP_PASS,
    },
});

async function sendEmail(to, subject, text, html) {
    try {
        const info = await transporter.sendMail({
            from: process.env.SMTP_USER,
            to,
            subject,
            text,
            html,
        });

        return {success: true, messageId: info.messageId};
    } catch (error) {
        console.error("Error sendin email: ", error);
        return {success: false, error: error.message};
    }
}

export default sendEmail;