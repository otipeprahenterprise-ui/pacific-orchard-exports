import { NextResponse } from "next/server"
import nodemailer from "nodemailer"

export async function POST(req: Request) {
  try {
    const { name, email, company, phone, inquiryType, message } = await req.json()

    // SMTP Configuration
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: true, // Use SSL/TLS
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    // Email to info@evoexports.com
    const mailOptionsToAdmin = {
      from: `"${name}" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_RECEIVER,
      subject: `New Inquiry: ${inquiryType} from ${name}`,
      replyTo: email,
      text: `
        Name: ${name}
        Email: ${email}
        Company: ${company || "N/A"}
        Phone: ${phone || "N/A"}
        Inquiry Type: ${inquiryType}
        Message: ${message}
      `,
      html: `
        <h3>New Inquiry Details</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Company:</strong> ${company || "N/A"}</p>
        <p><strong>Phone:</strong> ${phone || "N/A"}</p>
        <p><strong>Inquiry Type:</strong> ${inquiryType}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, "<br>")}</p>
      `,
    }

    // Confirmation Email to User
    const mailOptionsToUser = {
      from: `"Eshcol Valley Orchards Exports" <${process.env.SMTP_USER}>`,
      to: email,
      subject: "Thank you for your inquiry - Eshcol Valley Orchards Exports",
      text: `
        Dear ${name},

        Thank you for contacting Eshcol Valley Orchards Exports. We have received your inquiry regarding "${inquiryType}".

        Our team will review your message and get back to you within 24 hours.

        Best regards,
        The Eshcol Valley Orchards Exports Team
      `,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <h2 style="color: #c2410c;">Thank You for Reaching Out!</h2>
          <p>Dear <strong>${name}</strong>,</p>
          <p>We've received your inquiry regarding <strong>${inquiryType}</strong> and we're excited to connect with you.</p>
          <div style="background-color: #f9f9f9; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 0;"><strong>What's Next?</strong></p>
            <p style="margin: 5px 0 0 0;">Our specialists are reviewing your requirements and will provide a response within 24 hours.</p>
          </div>
          <p>In the meantime, feel free to visit our website to explore our latest apple varieties and export processes.</p>
          <p>Best regards,<br><strong>Eshcol Valley Orchards Exports Team</strong></p>
          <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;">
          <p style="font-size: 12px; color: #777;">This is an automated confirmation. Please do not reply directly to this email.</p>
        </div>
      `,
    }

    // Send both emails
    await Promise.all([
      transporter.sendMail(mailOptionsToAdmin),
      transporter.sendMail(mailOptionsToUser),
    ])

    return NextResponse.json({ message: "Emails sent successfully" }, { status: 200 })
  } catch (error: any) {
    console.error("Email API Error:", error)
    return NextResponse.json(
      { message: "Failed to send emails", error: error.message },
      { status: 500 }
    )
  }
}
