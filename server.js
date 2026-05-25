const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// ================= CONTACT FORM API =================

app.post("/contact", async (req, res) => {

    const { name, email, message } = req.body;

    try {

        const transporter = nodemailer.createTransport({

            service: "gmail",

            auth: {
                user: process.env.EMAIL,
                pass: process.env.PASSWORD
            }
        });

        const mailOptions = {

            from: process.env.EMAIL,

            to: process.env.EMAIL,

            subject: `Portfolio Contact From ${name}`,

            text: `
Name: ${name}

Email: ${email}

Message:
${message}
            `
        };

        await transporter.sendMail(mailOptions);

        res.status(200).json({
            message: "Message Sent Successfully!"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Failed To Send Message"
        });
    }
});

app.listen(5000, () => {
    console.log("Server Running On Port 5000");
});