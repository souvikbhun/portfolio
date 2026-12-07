import nodemailer from 'nodemailer';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_NAME_LENGTH = 120;
const MAX_EMAIL_LENGTH = 254;
const MAX_SERVICE_LENGTH = 120;
const MIN_MESSAGE_LENGTH = 10;
const MAX_MESSAGE_LENGTH = 5000;

function stripHeaderLineBreaks(value) {
    return String(value ?? '').replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

export function validateContactPayload(payload) {
    if (!payload || typeof payload !== 'object') {
        return { valid: false, error: 'Invalid request payload.' };
    }

    const name = stripHeaderLineBreaks(payload.name);
    const email = stripHeaderLineBreaks(payload.email);
    const service = stripHeaderLineBreaks(payload.service) || 'General Inquiry';
    const message = String(payload.message ?? '').trim();

    if (!name || !EMAIL_REGEX.test(email) || message.length < MIN_MESSAGE_LENGTH) {
        return {
            valid: false,
            error: 'Please provide your name, a valid email address, and a brief note (at least 10 characters).',
        };
    }

    if (
        name.length > MAX_NAME_LENGTH ||
        email.length > MAX_EMAIL_LENGTH ||
        service.length > MAX_SERVICE_LENGTH ||
        message.length > MAX_MESSAGE_LENGTH
    ) {
        return {
            valid: false,
            error: 'One or more fields exceed the maximum allowed length.',
        };
    }

    return {
        valid: true,
        data: { name, email, service, message },
    };
}

export function createMailTransporter() {
    const user = process.env.SMTP_USER?.trim();
    const pass = process.env.SMTP_PASS?.replace(/\s+/g, '');

    if (!user || !pass) {
        throw new Error('Missing SMTP_USER or SMTP_PASS environment variables.');
    }

    const host = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
    const port = Number(process.env.SMTP_PORT || 465);
    const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE !== 'false' : port === 465;

    return nodemailer.createTransport({
        host,
        port,
        secure,
        auth: { user, pass },
    });
}

function buildInquiryEmail({ name, email, service, message }) {
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeService = escapeHtml(service);
    const safeMessageHtml = escapeHtml(message).replace(/\r?\n/g, '<br />');

    const subject = `[Portfolio Inquiry] ${service} — from ${name}`;
    const text = [
        'New Portfolio Contact Inquiry',
        '=============================',
        `Name: ${name}`,
        `Email: ${email}`,
        `Project Type: ${service}`,
        '',
        'Project Brief:',
        message,
    ].join('\n');

    const html = `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #f5f5f3; padding: 32px 16px; color: #171717;">
            <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border: 1px solid #e5e5e0; border-radius: 12px; overflow: hidden;">
                <div style="background-color: #111111; color: #ffffff; padding: 24px 28px;">
                    <p style="margin: 0 0 6px; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #b3de4f;">
                        Portfolio Inquiry
                    </p>
                    <h1 style="margin: 0; font-size: 22px; font-weight: 600;">
                        ${safeService}
                    </h1>
                </div>
                <div style="padding: 28px;">
                    <table style="width: 100%; border-collapse: collapse; margin-bottom: 22px;">
                        <tr>
                            <td style="padding: 8px 0; font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #737373; width: 130px;">Name</td>
                            <td style="padding: 8px 0; font-size: 15px; font-weight: 600; color: #171717;">${safeName}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0; font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #737373; border-top: 1px solid #efefef;">Email</td>
                            <td style="padding: 8px 0; font-size: 15px; border-top: 1px solid #efefef;">
                                <a href="mailto:${safeEmail}" style="color: #171717; text-decoration: underline;">${safeEmail}</a>
                            </td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0; font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #737373; border-top: 1px solid #efefef;">Project Type</td>
                            <td style="padding: 8px 0; font-size: 15px; color: #171717; border-top: 1px solid #efefef;">${safeService}</td>
                        </tr>
                    </table>
                    <div style="padding-top: 16px; border-top: 1px solid #efefef;">
                        <p style="margin: 0 0 10px; font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #737373;">
                            Project Brief
                        </p>
                        <p style="margin: 0; font-size: 15px; line-height: 1.65; color: #262626;">
                            ${safeMessageHtml}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    `.trim();

    return { subject, text, html };
}

export async function sendContactEmail(data) {
    const transporter = createMailTransporter();
    const smtpUser = process.env.SMTP_USER.trim();
    const recipient = process.env.CONTACT_TO_EMAIL?.trim() || smtpUser;
    const { subject, text, html } = buildInquiryEmail(data);

    return transporter.sendMail({
        from: `"Portfolio Contact" <${smtpUser}>`,
        to: recipient,
        replyTo: `"${data.name}" <${data.email}>`,
        subject,
        text,
        html,
    });
}

function sendJson(res, statusCode, payload) {
    if (typeof res.status === 'function' && typeof res.json === 'function') {
        return res.status(statusCode).json(payload);
    }
    res.statusCode = statusCode;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify(payload));
    return res;
}

function parseBody(body) {
    if (typeof body !== 'string') {
        return body;
    }
    try {
        return JSON.parse(body);
    } catch {
        return null;
    }
}

async function readRequestBody(req) {
    if (req.body !== undefined) {
        return parseBody(req.body);
    }

    const maxBytes = 64 * 1024;
    let totalBytes = 0;
    const chunks = [];

    for await (const chunk of req) {
        totalBytes += chunk.length;
        if (totalBytes > maxBytes) {
            const err = new Error('Payload too large.');
            err.statusCode = 413;
            throw err;
        }
        chunks.push(chunk);
    }

    const raw = Buffer.concat(chunks).toString('utf8').trim();
    return raw ? parseBody(raw) : null;
}

export async function handleContactRequest(req, res) {
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
    }

    let parsedBody;
    try {
        parsedBody = await readRequestBody(req);
    } catch (error) {
        if (error?.statusCode === 413) {
            return sendJson(res, 413, { ok: false, error: 'Request payload is too large.' });
        }
        return sendJson(res, 400, { ok: false, error: 'Invalid request payload.' });
    }

    const validation = validateContactPayload(parsedBody);
    if (!validation.valid) {
        return sendJson(res, 400, { ok: false, error: validation.error });
    }

    try {
        await sendContactEmail(validation.data);
        return sendJson(res, 200, {
            ok: true,
            message: 'Your inquiry has been sent successfully.',
        });
    } catch (error) {
        console.error('Contact mailer error:', error);
        return sendJson(res, 500, {
            ok: false,
            error: 'Unable to send your inquiry right now. Please try emailing directly.',
        });
    }
}
