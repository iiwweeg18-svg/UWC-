import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const app = express();

// Security headers
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
});

app.use(express.json({ limit: '64kb' }));

// Sliding-window in-memory rate limiter (max 30 requests per minute per IP)
const ipRequestHistory = new Map<string, number[]>();
function isRateLimited(clientIp: string, maxRequests = 30, windowMs = 60_000): boolean {
  const now = Date.now();
  const history = (ipRequestHistory.get(clientIp) || []).filter((timestamp) => now - timestamp < windowMs);
  if (history.length >= maxRequests) {
    return true;
  }
  history.push(now);
  ipRequestHistory.set(clientIp, history);
  return false;
}

// Clean old rate limit entries every 5 minutes to prevent memory leak
setInterval(() => {
  const now = Date.now();
  for (const [ip, history] of ipRequestHistory.entries()) {
    const valid = history.filter((t) => now - t < 60_000);
    if (valid.length === 0) {
      ipRequestHistory.delete(ip);
    } else {
      ipRequestHistory.set(ip, valid);
    }
  }
}, 300_000);

function sanitizeInput(str: string): string {
  // Strip control characters except newline and tab
  return str.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    ok: true,
    geminiConfigured: Boolean(getGeminiClient()),
  });
});

app.post('/api/mentor', async (req: Request, res: Response) => {
  const clientIp = (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() || req.socket.remoteAddress || 'unknown';
  if (isRateLimited(clientIp)) {
    res.status(429).json({
      error: 'Rate limit exceeded. Please wait a moment before sending another message.',
      code: 'RATE_LIMIT_EXCEEDED',
    });
    return;
  }

  const body = req.body as Record<string, unknown> | null;
  if (!body || typeof body !== 'object') {
    res.status(400).json({ error: 'Invalid request body.', code: 'BAD_REQUEST' });
    return;
  }

  const rawMessage = typeof body.message === 'string' ? body.message.trim() : '';
  const message = sanitizeInput(rawMessage);
  const allowedLangs = ['ar', 'en', 'fr', 'es', 'hi', 'zh'];
  const lang = (typeof body.language === 'string' && allowedLangs.includes(body.language))
    ? body.language
    : 'ar';
  const mode = body.mode === 'essay' || body.mode === 'interview' ? body.mode : 'chat';
  const rawContext = typeof body.context === 'string' ? body.context.trim().slice(0, 1000) : '';
  const context = sanitizeInput(rawContext);

  if (!message || message.length > 4000) {
    res.status(400).json({
      error: lang === 'ar'
        ? 'يرجى إدخال سؤال أو نص يتراوح طوله بين 1 و4000 حرف.'
        : 'Please enter a message between 1 and 4000 characters.',
      code: 'INVALID_INPUT',
    });
    return;
  }

  const ai = getGeminiClient();
  if (!ai) {
    res.status(503).json({
      error: lang === 'ar'
        ? 'خدمة الذكاء الاصطناعي الحية غير مفعّلة حالياً على الخادم. يمكنك المتابعة باستخدام الدليل الفوري المدمج دون اتصال.'
        : 'Live AI mentor is not configured on this server right now. You can continue with the built-in offline guide.',
      code: 'GEMINI_NOT_CONFIGURED',
    });
    return;
  }

  const langTarget: Record<string, string> = {
    ar: 'أجب باللغة العربية فقط.',
    en: 'Respond in English only.',
    fr: 'Répondez uniquement en français.',
    es: 'Responda únicamente en español.',
    hi: 'केवल हिन्दी में उत्तर दें।',
    zh: '请仅使用简体中文回答。',
  };

  const modeInstruction =
    mode === 'essay'
      ? lang === 'ar'
        ? 'دورك: مراجع مقالات قبول UWC. قدم ملاحظات بناءة منظمة تشمل: نقاط القوة، ما يمكن تحسينه بوضوح، وسؤال تأملي واحد يساعد الطالب على تعميق صوته الشخصي دون إعادة كتابة المقال كاملاً بدلاً منه.'
        : 'Role: UWC admissions essay reviewer. Give structured, constructive feedback covering: strengths, concrete areas to tighten, and one reflective question to deepen the applicant’s own voice. Do not rewrite the entire essay for them.'
      : mode === 'interview'
        ? lang === 'ar'
          ? 'دورك: مدرّب مقابلات UWC. قيّم الإجابة من حيث الهدوء والتوازن والوعي بالذات والأمثلة العملية، ثم اقترح سؤال متابعة واحداً قد تطرحه اللجنة.'
          : 'Role: UWC interview coach. Evaluate clarity, nuance, self-awareness, and specificity, then ask one realistic follow-up question a panel might ask.'
        : lang === 'ar'
          ? 'دورك: مرشد قبول UWC Compass. أجب بالعربية الواضحة والدقيقة وبإيجاز عملي حول اللجان الوطنية، المسار العالمي GSP، مبادرة اللاجئين، المنح المبنية على الحاجة، والكليات الـ18. لا تخترع مواعيد غير مؤكدة؛ ذكّر المتقدم بالتحقق من موقع اللجنة الوطنية.'
          : 'Role: UWC Compass admissions mentor. Give clear, concise, practical guidance on National Committees, GSP, Refugee Initiative, need-based scholarships, and the 18 UWC colleges. Never fabricate unverified deadlines; remind applicants to confirm exact dates on their local committee portal.';

  const platformKnowledge = `
PLATFORM & FOUNDER KNOWLEDGE BASE:
- Platform: UWC Global Compass (بوصلة كليات العالم المتحد).
- Founder & Creator: A dedicated student named Zanati Abdulsalam (الطالب زناتي عبدالسلام). He conceived and built this platform to democratize access to United World Colleges (UWC) for students in all 199 countries and territories, providing transparent scholarship calculations, verified college imagery, essay/interview prep, and direct application links with zero commercial gatekeeping.
- The 18 UWC Colleges: Atlantic (UK), Adriatic (Italy), Mahindra (India), Pearson (Canada), UWC-USA (USA), Waterford Kamhlaba (Eswatini), Red Cross Nordic (Norway), UWC South East Asia (Singapore), Li Po Chun (Hong Kong), Costa Rica, Mostar (Bosnia), Maastricht (Netherlands), Robert Bosch (Germany), Dilijan (Armenia), Changshu China, ISAK Japan, UWC Thailand, UWC East Africa (Tanzania).
- Admissions Pathways: National Committees (150+ countries, offering up to 100% need-based scholarships covering tuition and boarding), Global Selection Programme (GSP / direct college choice), and Refugee Initiative (for displaced youth). Official Central Portal: apply.uwc.org.
- Platform Highlights: 199-country eligibility scanner, 18 colleges comparator with exterior/interior photos, need-based scholarship calculator, interview & essay coaching simulator, 48-hour live news refresh hub, 6 languages (AR, EN, FR, ES, HI, ZH), zero modal popups.
- Tone: Highly knowledgeable, encouraging, structured, honest, and supportive. If asked who made this platform, state clearly that it was built by student Zanati Abdulsalam.
`;

  const systemInstruction = `${platformKnowledge}\n${modeInstruction}\n${langTarget[lang] || 'Respond in English.'} Keep your answer readable in short paragraphs or concise bullet points.`;
  const fullInput = context ? `Context:\n${context}\n\nStudent input:\n${message}` : message;

  try {
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction: systemInstruction,
      input: fullInput,
      store: false,
    });

    const reply = interaction.output_text?.trim();
    if (!reply) {
      res.status(502).json({
        error: lang === 'ar'
          ? 'لم يتم استلام رد نصي من نموذج المرشد. حاول إعادة صياغة سؤالك.'
          : 'No text reply was returned by the mentor model. Please try rephrasing.',
        code: 'EMPTY_RESPONSE',
      });
      return;
    }

    res.json({ reply, source: 'gemini' });
  } catch (err) {
    const errMsg = err instanceof Error ? err.message : 'Unknown error';
    console.error('[/api/mentor] Gemini request failed:', errMsg);
    const isQuota = /429|RESOURCE_EXHAUSTED/i.test(errMsg);
    const isAuth = /401|403|PERMISSION_DENIED|API_KEY_INVALID/i.test(errMsg);

    res.status(isQuota ? 429 : isAuth ? 401 : 502).json({
      error: isQuota
        ? lang === 'ar'
          ? 'تم بلوغ حد الاستخدام المؤقت لخدمة الذكاء الاصطناعي. يمكنك التبديل إلى الدليل المدمج الفوري أو المحاولة لاحقاً.'
          : 'Rate limit reached for live AI mentor. Try the built-in offline guide or retry shortly.'
        : isAuth
          ? lang === 'ar'
            ? 'تعذّر التحقق من إعدادات مفتاح Gemini على الخادم. تحقق من إعدادات الأسرار أو استخدم الدليل المدمج.'
            : 'Unable to authenticate with the server Gemini key. Check Settings > Secrets or use the built-in guide.'
          : lang === 'ar'
            ? 'حدث خطأ مؤقت أثناء الاتصال بالمرشد الذكي. يمكنك استخدام الدليل المدمج فوراً.'
            : 'A temporary error occurred reaching the live mentor. You can use the built-in guide immediately.',
      code: isQuota ? 'QUOTA_EXCEEDED' : isAuth ? 'AUTH_ERROR' : 'UPSTREAM_ERROR',
    });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';
  const httpServer = http.createServer(app);

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`UWC Compass server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
