import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { handleContactRequest } from './contactMailer.js';
import { handleVisitorRequest } from './visitorCounter.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');

const app = express();
const port = Number(process.env.PORT || 3001);

app.use(express.json({ limit: '64kb' }));

app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
});

app.all('/api/contact', handleContactRequest);
app.all('/api/visitors', handleVisitorRequest);

if (fs.existsSync(distDir)) {
    app.use(express.static(distDir));
    app.use((req, res, next) => {
        if (req.method !== 'GET' || req.path.startsWith('/api/')) {
            return next();
        }
        return res.sendFile(path.join(distDir, 'index.html'));
    });
}

app.listen(port, () => {
    console.log(`Portfolio mailer server listening on http://localhost:${port}`);
});
