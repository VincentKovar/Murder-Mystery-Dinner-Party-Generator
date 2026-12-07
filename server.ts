import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { buildMysteryPrompt, MYSTERY_RESPONSE_SCHEMA, SYSTEM_INSTRUCTION, GEMINI_MODEL } from './src/utils/mysteryAI.ts';
import { createServer as createViteServer } from 'vite';
import { generateProceduralMystery } from './src/utils/proceduralGenerator.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(express.json({ limit: '10mb' }));

// Health check endpoint
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    hasApiKey: !!process.env.GEMINI_API_KEY,
  });
});

// Endpoint to generate a complete murder mystery game
app.post('/api/generate-mystery', async (req, res) => {
  try {
    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: buildMysteryPrompt(req.body || {}),
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: 'application/json',
        responseSchema: MYSTERY_RESPONSE_SCHEMA,
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    parsed.id = 'mystery-' + Date.now();
    parsed.createdAt = new Date().toISOString();

    return res.json({ success: true, game: parsed });
  } catch (error: any) {
    console.warn('Gemini API notice, activating procedural mystery engine fallback:', error?.message);
    const fallbackGame = generateProceduralMystery({
      scenario: req.body?.scenario || '1920s Speakeasy Masquerade',
      era: req.body?.era || '1920s Prohibition',
      tone: req.body?.tone || 'Classic Agatha Christie Whodunit',
      difficulty: req.body?.difficulty || 'detective',
      playerCount: req.body?.playerCount || 5,
      archetypes: req.body?.archetypes || [],
      customVictim: req.body?.customVictim || '',
      specialTwist: req.body?.specialTwist || '',
    });

    return res.json({
      success: true,
      game: fallbackGame,
      fallbackUsed: true,
      note: 'Crafted via Noir & Alibi Deductive Engine (AI model experienced temporary peak demand).',
    });
  }
});

// Setup Vite middleware in dev or static files in prod
async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Noir & Alibi server running at http://0.0.0.0:${port}`);
  });
}

startServer();
