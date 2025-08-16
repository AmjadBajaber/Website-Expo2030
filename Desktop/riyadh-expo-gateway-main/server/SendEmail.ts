// server/sendEmail.ts
/*import sgMail from '@sendgrid/mail';

sgMail.setApiKey(process.env.SENDGRID_API_KEY as string);
interface SendEmailOptions {
  to: string;
  subject: string;
  text?: string;
  html?: string;
}

export async function sendEmail({ to, subject, text, html }: SendEmailOptions) {
  const msg = {
    to,
    from: 'noreply@url3909.expo2030', // ✅ غيريها لبريدك الموثق في SendGrid
    subject,
    text,
    html,
  };

  try {
    await sgMail.send(msg);
    console.log('✅ Email sent to:', to);
    return { success: true };
  } catch (error: any) {
    console.error('❌ Error sending email:', error.response?.body || error.message);
    return { success: false, error };
  }
}*/