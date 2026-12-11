import { useEffect, useRef } from 'react';
import { useTheme } from '../../hooks/useTheme';

// Fast deterministic 2D integer hash for organic paper fiber & flame noise (no trig in inner loop)
function fastNoise2D(x, y) {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = x - xi;
    const yf = y - yi;
    const u = xf * xf * (3 - 2 * xf);
    const v = yf * yf * (3 - 2 * yf);

    const h = (ix, iy) => {
        let n = (ix * 374761393 + iy * 668265263) | 0;
        n = (n ^ (n >> 13)) * 1274126177;
        return ((n ^ (n >> 16)) >>> 0) / 4294967295;
    };

    const a = h(xi, yi);
    const b = h(xi + 1, yi);
    const c = h(xi, yi + 1);
    const d = h(xi + 1, yi + 1);

    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function fbmFast(x, y) {
    return (
        fastNoise2D(x, y) * 0.56 +
        fastNoise2D(x * 2.15 + 13.7, y * 2.15 + 7.3) * 0.29 +
        fastNoise2D(x * 4.5 + 29.1, y * 4.5 + 19.4) * 0.15
    );
}

function buildBookPaperPixels(bw, bh, fromTheme) {
    const canvas = document.createElement('canvas');
    canvas.width = bw;
    canvas.height = bh;
    const ctx = canvas.getContext('2d');
    if (!ctx) return new Uint8ClampedArray(bw * bh * 4);

    const isLight = fromTheme === 'light';
    ctx.fillStyle = isLight ? '#F3F1EA' : '#111113';
    ctx.fillRect(0, 0, bw, bh);

    // Subtle book-page gutter & warm vignette
    const vignette = ctx.createRadialGradient(
        bw * 0.5,
        bh * 0.45,
        Math.min(bw, bh) * 0.15,
        bw * 0.5,
        bh * 0.5,
        Math.max(bw, bh) * 0.78
    );
    if (isLight) {
        vignette.addColorStop(0, 'rgba(255, 254, 250, 0.55)');
        vignette.addColorStop(1, 'rgba(216, 207, 189, 0.5)');
    } else {
        vignette.addColorStop(0, 'rgba(28, 28, 32, 0.35)');
        vignette.addColorStop(1, 'rgba(4, 4, 6, 0.65)');
    }
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, bw, bh);

    // Subtle horizontal book paper rules
    ctx.strokeStyle = isLight ? 'rgba(115, 102, 82, 0.055)' : 'rgba(255, 255, 255, 0.025)';
    ctx.lineWidth = 1;
    for (let y = 10; y < bh; y += 12) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(bw, y);
        ctx.stroke();
    }

    const img = ctx.getImageData(0, 0, bw, bh);
    const data = img.data;
    // Fine paper grain
    for (let i = 0; i < data.length; i += 4) {
        const idx = i >> 2;
        const grain = (fastNoise2D((idx % bw) * 0.85, ((idx / bw) | 0) * 0.85) - 0.5) * 10;
        data[i] = Math.max(0, Math.min(255, data[i] + grain));
        data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + grain));
        data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + grain));
    }
    return data;
}

function buildBurnField(bw, bh, oxRatio, oyRatio) {
    const field = new Float32Array(bw * bh);
    const ox = oxRatio * bw;
    const oy = oyRatio * bh;

    const corners = [
        [0, 0],
        [bw, 0],
        [0, bh],
        [bw, bh],
    ];
    const maxDist = Math.max(...corners.map(([cx, cy]) => Math.hypot(cx - ox, cy - oy))) || 1;

    let minVal = Infinity;
    let maxVal = -Infinity;

    for (let y = 0; y < bh; y++) {
        for (let x = 0; x < bw; x++) {
            const dx = x - ox;
            const dy = y - oy;
            // Subtle upward thermal buoyancy so fire climbs naturally
            const dist = Math.hypot(dx, dy * (dy < 0 ? 0.92 : 1.04)) / maxDist;
            const nLarge = fbmFast((x / bw) * 5.8 + 3.1, (y / bh) * 5.8 + 1.9);
            const nFine = fastNoise2D((x / bw) * 24 + 9.4, (y / bh) * 24 + 5.2);
            const val = dist * 0.72 + nLarge * 0.24 + nFine * 0.07;

            const idx = y * bw + x;
            field[idx] = val;
            if (val < minVal) minVal = val;
            if (val > maxVal) maxVal = val;
        }
    }

    const span = maxVal - minVal || 1;
    for (let i = 0; i < field.length; i++) {
        field[i] = (field[i] - minVal) / span;
    }
    return field;
}

function drawBlackFlameTongue(ctx, x, y, width, height, lean, alpha, now) {
    if (alpha <= 0.01 || height <= 2) return;

    const sway = Math.sin(now * 0.018 + x * 0.05) * (width * 0.28) + lean;
    const tipX = x + sway;
    const tipY = y - height;

    ctx.save();

    // Subtle ash-silver / smoky halo so black fire stays razor-sharp even against dark surfaces
    ctx.beginPath();
    ctx.moveTo(x - width * 0.52, y + 2);
    ctx.bezierCurveTo(
        x - width * 0.65,
        y - height * 0.38,
        tipX - width * 0.26,
        y - height * 0.74,
        tipX,
        tipY
    );
    ctx.bezierCurveTo(
        tipX + width * 0.26,
        y - height * 0.74,
        x + width * 0.65,
        y - height * 0.38,
        x + width * 0.52,
        y + 2
    );
    ctx.closePath();

    ctx.shadowColor = `rgba(186, 194, 210, ${0.26 * alpha})`;
    ctx.shadowBlur = 10;
    ctx.fillStyle = `rgba(6, 6, 8, ${0.88 * alpha})`;
    ctx.fill();

    // Inner void-black flame core
    ctx.shadowBlur = 0;
    ctx.beginPath();
    ctx.moveTo(x - width * 0.3, y + 1);
    ctx.quadraticCurveTo(x - width * 0.34, y - height * 0.42, tipX, tipY + height * 0.14);
    ctx.quadraticCurveTo(x + width * 0.34, y - height * 0.42, x + width * 0.3, y + 1);
    ctx.closePath();
    ctx.fillStyle = `rgba(2, 2, 3, ${0.96 * alpha})`;
    ctx.fill();

    // Whisper-thin dark-slate rim highlight on one side for organic flame depth
    ctx.strokeStyle = `rgba(215, 222, 234, ${0.16 * alpha})`;
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(x - width * 0.46, y);
    ctx.bezierCurveTo(
        x - width * 0.54,
        y - height * 0.36,
        tipX - width * 0.2,
        y - height * 0.72,
        tipX,
        tipY
    );
    ctx.stroke();

    ctx.restore();
}

export default function ThemeBurnOverlay() {
    const { burnRequest } = useTheme();
    const canvasRef = useRef(null);

    useEffect(() => {
        if (!burnRequest) return undefined;

        const canvas = canvasRef.current;
        if (!canvas) {
            burnRequest.onCoverReady?.();
            burnRequest.onComplete?.();
            return undefined;
        }

        const ctx = canvas.getContext('2d');
        if (!ctx) {
            burnRequest.onCoverReady?.();
            burnRequest.onComplete?.();
            return undefined;
        }

        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const width = window.innerWidth;
        const height = window.innerHeight;
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        // Downscaled buffer for fast 60fps cellular organic paper-burn edges
        const targetW = Math.min(520, Math.max(280, Math.round(width * 0.42)));
        const targetH = Math.max(180, Math.round((targetW / width) * height));

        const paperBuffer = document.createElement('canvas');
        paperBuffer.width = targetW;
        paperBuffer.height = targetH;
        const pctx = paperBuffer.getContext('2d');
        if (!pctx) {
            burnRequest.onCoverReady?.();
            burnRequest.onComplete?.();
            return undefined;
        }

        const basePixels = buildBookPaperPixels(targetW, targetH, burnRequest.fromTheme);
        const frameImage = pctx.createImageData(targetW, targetH);
        frameImage.data.set(basePixels);
        pctx.putImageData(frameImage, 0, 0);

        // Paint full cover frame first, then flip underlying React theme
        ctx.drawImage(paperBuffer, 0, 0, width, height);
        burnRequest.onCoverReady?.();

        const oxRatio = Math.max(0, Math.min(1, burnRequest.originX / width));
        const oyRatio = Math.max(0, Math.min(1, burnRequest.originY / height));
        const burnField = buildBurnField(targetW, targetH, oxRatio, oyRatio);
        const isLightSource = burnRequest.fromTheme === 'light';

        const burnDuration = 1280;
        const startTime = performance.now();
        const smokePuffs = [];
        const flameWisps = [];
        const ashFlakes = [];
        let rafId = 0;

        const renderFrame = (now) => {
            const elapsed = now - startTime;
            const rawT = Math.min(1, elapsed / burnDuration);
            // Smooth ignition curve: catches gently, accelerates across page, settles cleanly
            const easeT =
                rawT < 0.5
                    ? 2.2 * rawT * rawT
                    : 1 - Math.pow(-2 * rawT + 2, 2.2) / 2;

            // Threshold sweeps from -0.02 (unburned) to 1.15 (fully burnt + scorch cleared)
            const threshold = -0.02 + easeT * 1.18;
            const rimSamples = [];
            const out = frameImage.data;
            const totalPixels = targetW * targetH;

            for (let i = 0; i < totalPixels; i++) {
                const p = i << 2;
                const delta = burnField[i] - threshold;

                if (delta <= 0) {
                    out[p + 3] = 0;
                    continue;
                }

                if (delta < 0.022) {
                    // Pitch-black charred ash lip
                    out[p] = 4;
                    out[p + 1] = 4;
                    out[p + 2] = 6;
                    out[p + 3] = 255;

                    if ((i & 15) === 0) {
                        rimSamples.push(i);
                    }
                } else if (delta < 0.052) {
                    // Soot & dark carbon transition
                    const k = (delta - 0.022) / 0.03;
                    const br = basePixels[p];
                    const bg = basePixels[p + 1];
                    const bb = basePixels[p + 2];
                    const soot = isLightSource ? 22 + k * 54 : 8 + k * 14;
                    out[p] = Math.round(soot * (1 - k * 0.4) + br * (k * 0.4));
                    out[p + 1] = Math.round(soot * 0.88 * (1 - k * 0.4) + bg * (k * 0.4));
                    out[p + 2] = Math.round(soot * 0.78 * (1 - k * 0.4) + bb * (k * 0.4));
                    out[p + 3] = 255;
                } else if (delta < 0.105) {
                    // Warm toasted / heat-scorched book paper gradient
                    const k = (delta - 0.052) / 0.053;
                    const scorch = 1 - (1 - k) * (1 - k);
                    if (isLightSource) {
                        out[p] = Math.round(basePixels[p] * (0.48 + 0.52 * scorch));
                        out[p + 1] = Math.round(basePixels[p + 1] * (0.37 + 0.63 * scorch));
                        out[p + 2] = Math.round(basePixels[p + 2] * (0.28 + 0.72 * scorch));
                    } else {
                        out[p] = Math.round(basePixels[p] * (0.55 + 0.45 * scorch));
                        out[p + 1] = Math.round(basePixels[p + 1] * (0.55 + 0.45 * scorch));
                        out[p + 2] = Math.round(basePixels[p + 2] * (0.58 + 0.42 * scorch));
                    }
                    out[p + 3] = 255;
                } else {
                    out[p] = basePixels[p];
                    out[p + 1] = basePixels[p + 1];
                    out[p + 2] = basePixels[p + 2];
                    out[p + 3] = 255;
                }
            }

            ctx.clearRect(0, 0, width, height);

            // 1. Draw the burning paper mask with physical paper-lift shadow over the revealed theme
            if (rawT < 1) {
                pctx.putImageData(frameImage, 0, 0);
                ctx.save();
                ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
                ctx.shadowBlur = 20;
                ctx.shadowOffsetY = 6;
                ctx.imageSmoothingEnabled = true;
                ctx.drawImage(paperBuffer, 0, 0, width, height);
                ctx.restore();
            }

            // 2. Spawn & draw realistic BLACK FIRE tongues, curling black smoke, and ash flakes along the active burn edge
            if (rimSamples.length && rawT < 0.96) {
                const scaleX = width / targetW;
                const scaleY = height / targetH;
                const sampleStride = Math.max(1, Math.floor(rimSamples.length / 34));

                for (let s = 0; s < rimSamples.length; s += sampleStride) {
                    const idx = rimSamples[s];
                    const sx = (idx % targetW) * scaleX;
                    const sy = ((idx / targetW) | 0) * scaleY;

                    // Immediate live black flame tongue attached to the burning paper edge
                    const flicker = 0.75 + 0.5 * fastNoise2D(sx * 0.04, now * 0.015);
                    drawBlackFlameTongue(
                        ctx,
                        sx,
                        sy + 4,
                        (14 + (idx % 10)) * flicker,
                        (26 + (idx % 22)) * flicker,
                        Math.sin(now * 0.01 + sx * 0.03) * 6,
                        Math.min(1, (1 - rawT) * 2.2),
                        now
                    );

                    // Spawn detached rising black flame wisps
                    if (Math.random() < 0.28 && flameWisps.length < 70) {
                        flameWisps.push({
                            x: sx + (Math.random() - 0.5) * 14,
                            y: sy,
                            vx: (Math.random() - 0.5) * 0.9,
                            vy: -1.6 - Math.random() * 2.4,
                            w: 10 + Math.random() * 14,
                            h: 22 + Math.random() * 26,
                            life: 1,
                            decay: 0.032 + Math.random() * 0.024,
                        });
                    }

                    // Spawn curling dark smoke puffs
                    if (Math.random() < 0.22 && smokePuffs.length < 65) {
                        smokePuffs.push({
                            x: sx + (Math.random() - 0.5) * 18,
                            y: sy - 6,
                            vx: (Math.random() - 0.5) * 0.75,
                            vy: -0.9 - Math.random() * 1.5,
                            r: 14 + Math.random() * 22,
                            life: 1,
                            decay: 0.018 + Math.random() * 0.014,
                        });
                    }

                    // Spawn fluttering charred black ash flakes
                    if (Math.random() < 0.32 && ashFlakes.length < 90) {
                        ashFlakes.push({
                            x: sx + (Math.random() - 0.5) * 14,
                            y: sy,
                            vx: (Math.random() - 0.5) * 1.6,
                            vy: -1.1 - Math.random() * 2.2,
                            size: 2 + Math.random() * 4.2,
                            rot: Math.random() * Math.PI * 2,
                            vRot: (Math.random() - 0.5) * 0.2,
                            life: 1,
                            decay: 0.016 + Math.random() * 0.016,
                        });
                    }
                }
            }

            // Render rising dark smoke wisps behind detached flames
            for (let i = smokePuffs.length - 1; i >= 0; i--) {
                const s = smokePuffs[i];
                s.x += s.vx + Math.sin(now * 0.004 + i) * 0.4;
                s.y += s.vy;
                s.r += 0.42;
                s.life -= s.decay;
                if (s.life <= 0) {
                    smokePuffs.splice(i, 1);
                    continue;
                }
                const g = ctx.createRadialGradient(s.x, s.y, 1, s.x, s.y, s.r);
                g.addColorStop(0, `rgba(10, 10, 13, ${0.34 * s.life})`);
                g.addColorStop(0.55, `rgba(28, 30, 36, ${0.16 * s.life})`);
                g.addColorStop(1, 'rgba(10, 10, 13, 0)');
                ctx.fillStyle = g;
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                ctx.fill();
            }

            // Render detached rising black flame wisps
            for (let i = flameWisps.length - 1; i >= 0; i--) {
                const f = flameWisps[i];
                f.x += f.vx + Math.sin(now * 0.012 + i) * 0.6;
                f.y += f.vy;
                f.life -= f.decay;
                if (f.life <= 0) {
                    flameWisps.splice(i, 1);
                    continue;
                }
                drawBlackFlameTongue(
                    ctx,
                    f.x,
                    f.y,
                    f.w * f.life,
                    f.h * (0.55 + 0.45 * f.life),
                    f.vx * 5,
                    f.life * 0.9,
                    now
                );
            }

            // Render fluttering charred black ash flakes
            for (let i = ashFlakes.length - 1; i >= 0; i--) {
                const a = ashFlakes[i];
                a.x += a.vx + Math.sin(now * 0.009 + i) * 0.45;
                a.y += a.vy;
                a.rot += a.vRot;
                a.life -= a.decay;
                if (a.life <= 0) {
                    ashFlakes.splice(i, 1);
                    continue;
                }
                ctx.save();
                ctx.translate(a.x, a.y);
                ctx.rotate(a.rot);
                ctx.globalAlpha = Math.max(0, a.life * 0.9);
                ctx.fillStyle = '#08080a';
                ctx.strokeStyle = 'rgba(195, 202, 214, 0.22)';
                ctx.lineWidth = 0.6;
                ctx.beginPath();
                ctx.rect(-a.size * 0.6, -a.size * 0.35, a.size * 1.2, a.size * 0.7);
                ctx.fill();
                ctx.stroke();
                ctx.restore();
            }

            if (rawT < 1 || flameWisps.length > 0 || smokePuffs.length > 0 || ashFlakes.length > 0) {
                rafId = requestAnimationFrame(renderFrame);
            } else {
                burnRequest.onComplete?.();
            }
        };

        rafId = requestAnimationFrame(renderFrame);
        return () => {
            cancelAnimationFrame(rafId);
        };
    }, [burnRequest]);

    if (!burnRequest) return null;

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            style={{
                position: 'fixed',
                inset: 0,
                width: '100vw',
                height: '100vh',
                zIndex: 2000,
                pointerEvents: 'none',
            }}
        />
    );
}
