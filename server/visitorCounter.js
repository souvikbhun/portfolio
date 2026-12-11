import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const LOCAL_STORE_PATH = path.resolve(__dirname, '../data/visitors.json');
const TMP_STORE_PATH = path.join(os.tmpdir(), 'souvik-portfolio-visitors.json');
const REDIS_KEY = 'portfolio:visitor_count';

let queue = Promise.resolve();

function enqueue(task) {
    const run = queue.then(task, task);
    queue = run.catch(() => {});
    return run;
}

function getRedisConfig() {
    const url = (
        process.env.UPSTASH_REDIS_REST_URL ||
        process.env.KV_REST_API_URL ||
        ''
    ).trim().replace(/\/+$/, '');
    const token = (
        process.env.UPSTASH_REDIS_REST_TOKEN ||
        process.env.KV_REST_API_TOKEN ||
        ''
    ).trim();

    if (!url || !token) return null;
    return { url, token };
}

async function queryRedis(command, key) {
    const cfg = getRedisConfig();
    if (!cfg) return null;

    const response = await fetch(`${cfg.url}/${command}/${encodeURIComponent(key)}`, {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${cfg.token}`,
        },
    });

    if (!response.ok) {
        throw new Error(`Redis REST request failed with status ${response.status}`);
    }

    const data = await response.json();
    const numeric = Number(data?.result ?? 0);
    return Number.isFinite(numeric) && numeric >= 0 ? numeric : 0;
}

async function readCountFromFile(filePath) {
    try {
        const raw = await fs.readFile(filePath, 'utf8');
        const parsed = JSON.parse(raw);
        const count = Number(parsed?.count ?? 0);
        return Number.isFinite(count) && count >= 0 ? count : 0;
    } catch (err) {
        if (err?.code === 'ENOENT') return null;
        throw err;
    }
}

async function writeCountToFile(filePath, count) {
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(
        filePath,
        JSON.stringify({ count, updatedAt: new Date().toISOString() }, null, 2),
        'utf8'
    );
}

async function getOrUpdateFileCount(increment) {
    return enqueue(async () => {
        const targetPaths = [LOCAL_STORE_PATH, TMP_STORE_PATH];

        for (const filePath of targetPaths) {
            try {
                const existing = await readCountFromFile(filePath);
                const baseCount = existing !== null ? existing : 0;
                const nextCount = increment ? baseCount + 1 : baseCount;

                if (increment || existing === null) {
                    await writeCountToFile(filePath, nextCount);
                }

                return nextCount;
            } catch {
                // Try fallback writable path if repo directory is read-only
            }
        }

        return increment ? 1 : 0;
    });
}

export async function getVisitorCount() {
    if (getRedisConfig()) {
        return (await queryRedis('get', REDIS_KEY)) ?? 0;
    }
    return getOrUpdateFileCount(false);
}

export async function incrementVisitorCount() {
    if (getRedisConfig()) {
        return (await queryRedis('incr', REDIS_KEY)) ?? 1;
    }
    return getOrUpdateFileCount(true);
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

export async function handleVisitorRequest(req, res) {
    res.setHeader('Cache-Control', 'no-store');

    try {
        if (req.method === 'GET') {
            const count = await getVisitorCount();
            return sendJson(res, 200, { ok: true, count });
        }

        if (req.method === 'POST') {
            const count = await incrementVisitorCount();
            return sendJson(res, 200, { ok: true, count });
        }

        res.setHeader('Allow', 'GET, POST');
        return sendJson(res, 405, { ok: false, error: 'Method not allowed.' });
    } catch (err) {
        console.error('Visitor counter error:', err);
        return sendJson(res, 500, { ok: false, error: 'Unable to process visitor count.' });
    }
}
