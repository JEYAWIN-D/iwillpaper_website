import { NextResponse } from 'next/server';
import { z } from 'zod';
import { Resend } from 'resend';
import nodemailer from 'nodemailer';
import { siteConfig } from '@/content/site.config';

const serverQuoteSchema = z.object({
  name: z.string().min(2),
  company: z.string().min(2),
  phone: z.string().min(8),
  email: z.string().email(),
  productType: z.string().min(1),
  quantity: z.string().min(1),
  dimensions: z.string().optional(),
  message: z.string().min(10),
  websiteHoney: z.string().max(0).optional(),
  submittedAfterMs: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const raw = {
      name: String(formData.get('name') || ''),
      company: String(formData.get('company') || ''),
      phone: String(formData.get('phone') || ''),
      email: String(formData.get('email') || ''),
      productType: String(formData.get('productType') || ''),
      quantity: String(formData.get('quantity') || ''),
      dimensions: String(formData.get('dimensions') || ''),
      message: String(formData.get('message') || ''),
      websiteHoney: String(formData.get('websiteHoney') || ''),
      submittedAfterMs: String(formData.get('submittedAfterMs') || ''),
    };

    // Spam guard: honeypot & instant bot submission (< 1200ms)
    if (raw.websiteHoney && raw.websiteHoney.length > 0) {
      return NextResponse.json({ ok: true, referenceId: 'IWP-FILTERED' });
    }
    const elapsed = Number(raw.submittedAfterMs || 0);
    if (elapsed > 0 && elapsed < 1200) {
      return NextResponse.json(
        { error: 'Submission too fast. Please try again.' },
        { status: 400 }
      );
    }

    const parsed = serverQuoteSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Please complete all required fields accurately.' },
        { status: 400 }
      );
    }

    const artworkFile = formData.get('artworkFile');
    let attachmentBuffer: Buffer | null = null;
    let attachmentName = '';

    if (artworkFile instanceof File && artworkFile.size > 0) {
      if (artworkFile.size > 10 * 1024 * 1024) {
        return NextResponse.json({ error: 'Attachment exceeds 10MB limit.' }, { status: 400 });
      }
      attachmentBuffer = Buffer.from(await artworkFile.arrayBuffer());
      attachmentName = artworkFile.name;
    }

    const referenceId = `IWP-${Date.now().toString().slice(-6)}`;
    const { name, company, phone, email, productType, quantity, dimensions, message } = parsed.data;

    const emailSubject = `[Quote ${referenceId}] ${productType} — ${company}`;
    const emailText = [
      `Reference: ${referenceId}`,
      `Name: ${name}`,
      `Company: ${company}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Product: ${productType}`,
      `Quantity: ${quantity}`,
      `Dimensions: ${dimensions || 'Not specified'}`,
      `Attachment: ${attachmentName || 'None'}`,
      '',
      'Specifications / Message:',
      message,
    ].join('\n');

    const adminEmail = process.env.QUOTE_ADMIN_EMAIL || siteConfig.contact.email;
    const fromEmail = process.env.QUOTE_FROM_EMAIL || 'IWill Paper Products <onboarding@resend.dev>';

    if (process.env.RESEND_API_KEY && !process.env.RESEND_API_KEY.includes('placeholder')) {
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from: fromEmail,
        to: [adminEmail],
        replyTo: email,
        subject: emailSubject,
        text: emailText,
        attachments:
          attachmentBuffer && attachmentName
            ? [{ filename: attachmentName, content: attachmentBuffer }]
            : undefined,
      });
    } else if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: process.env.SMTP_SECURE === 'true',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: fromEmail,
        to: adminEmail,
        replyTo: email,
        subject: emailSubject,
        text: emailText,
        attachments:
          attachmentBuffer && attachmentName
            ? [{ filename: attachmentName, content: attachmentBuffer }]
            : undefined,
      });
    } else {
      // Safe fallback when email credentials are not yet configured
      console.info('[Quote API — Dev/Placeholder Mode]', { referenceId, company, productType });
    }

    return NextResponse.json({ ok: true, referenceId });
  } catch (err) {
    console.error('Quote API error:', err);
    return NextResponse.json(
      { error: 'Unable to process quote request right now. Please call +91 4344 653 141.' },
      { status: 500 }
    );
  }
}
