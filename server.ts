import 'dotenv/config';
import http from 'http';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import { WebSocket, WebSocketServer } from 'ws';
import {
  createCommunityNote,
  deleteCommunityNote,
  getCommunityCountsByChapter,
  loadCommunityNotes,
  toggleCommunityNoteUpvote,
} from './server/communityNotesStore.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

interface LessonScenePayload {
  sceneNumber: number;
  title: string;
  visualType: 'concept-flow' | 'formula-derivation' | 'comparison' | 'example-walkthrough';
  diagramNodes: string[];
  highlightFormula: string;
  bulletPoints: string[];
  narration: string;
}

interface GeneratedScript {
  lessonTitle: string;
  summaryCaption: string;
  scenes: LessonScenePayload[];
}

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      'GEMINI_API_KEY is not configured in environment secrets.'
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function synthesizeSceneAudio(
  ai: GoogleGenAI,
  narrationText: string,
  voiceStyle: string
): Promise<string | null> {
  try {
    const ttsResponse = await ai.models.generateContent({
      model: 'gemini-3.8-flash-lite-tts',
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: narrationText,
              speechMetadata: {
                style: voiceStyle,
              },
            },
          ],
        },
      ],
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });

    const base64Audio =
      ttsResponse.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) return null;
    return `data:audio/wav;base64,${base64Audio}`;
  } catch (err) {
    console.warn('TTS synthesis failed for scene:', err);
    return null;
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/ai-video-lesson', async (req, res) => {
    try {
      const {
        subjectId,
        subjectTitle,
        chapterNumber,
        chapterTitle,
        overview,
        keyPoints,
        formulas,
        customTopic,
      } = req.body as {
        subjectId?: string;
        subjectTitle?: string;
        chapterNumber?: number;
        chapterTitle?: string;
        overview?: string;
        keyPoints?: string[];
        formulas?: string[];
        customTopic?: string;
      };

      if (!subjectTitle || (!chapterTitle && !customTopic)) {
        res.status(400).json({
          error: 'Subject and chapter or topic are required to generate an AI video lesson.',
        });
        return;
      }

      const ai = getGeminiClient();

      const languageRule =
        subjectId === 'hindi'
          ? 'Write all scene titles, bullet points, diagram nodes, and spoken narration in clear, natural Class 9 Hindi (Devanagari script) suitable for MSCERT Hindi Lokbharati students.'
          : subjectId === 'marathi'
          ? 'Write all scene titles, bullet points, diagram nodes, and spoken narration in clear, natural Class 9 Marathi (Devanagari script) suitable for MSCERT Marathi Aksharbharati students.'
          : 'Write all content in clear, engaging Class 9 Indian English suitable for MSCERT Maharashtra State Board students.';

      const topicFocus = customTopic
        ? `Topic requested by student: "${customTopic}" within MSCERT Class 9 ${subjectTitle}.`
        : `MSCERT Class 9 ${subjectTitle} — Chapter ${chapterNumber ?? ''}: ${chapterTitle}.
Overview: ${overview ?? ''}
Key Concepts: ${(keyPoints ?? []).slice(0, 6).join(' | ')}
Key Formulas/Rules: ${(formulas ?? []).slice(0, 4).join(' | ')}`;

      const prompt = `Create a 4-scene animated educational explanation video script for a Maharashtra State Board (MSCERT) 9th standard student.
${topicFocus}

Requirements:
- ${languageRule}
- Each scene must teach one clear step of the lesson progressively (Scene 1: Introduction & Core Idea, Scene 2: Mechanism / Proof / Breakdown, Scene 3: Key Formula / Grammar / Real Example, Scene 4: Exam Tip & Quick Summary).
- Keep narration crisp (30 to 45 words per scene) so each scene plays smoothly in ~12-18 seconds.
- Keep diagramNodes short (3 to 4 visual steps/labels, max 6 words each).
- Keep bulletPoints concise (2 to 3 points per scene, max 14 words each).
- Provide a short highlightFormula (equation, law, rhyme scheme, or key takeaway line) for each scene.`;

      const scriptResponse = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction:
            'You are an expert Maharashtra State Board (MSCERT) Class 9 teacher creating structured, crystal-clear animated video lessons.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              lessonTitle: { type: Type.STRING },
              summaryCaption: { type: Type.STRING },
              scenes: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    sceneNumber: { type: Type.INTEGER },
                    title: { type: Type.STRING },
                    visualType: {
                      type: Type.STRING,
                      enum: [
                        'concept-flow',
                        'formula-derivation',
                        'comparison',
                        'example-walkthrough',
                      ],
                    },
                    diagramNodes: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    highlightFormula: { type: Type.STRING },
                    bulletPoints: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    narration: { type: Type.STRING },
                  },
                  required: [
                    'sceneNumber',
                    'title',
                    'visualType',
                    'diagramNodes',
                    'highlightFormula',
                    'bulletPoints',
                    'narration',
                  ],
                },
              },
            },
            required: ['lessonTitle', 'summaryCaption', 'scenes'],
          },
        },
      });

      const rawJson = (scriptResponse.text ?? '').trim();
      if (!rawJson) {
        res.status(502).json({
          error: 'AI model returned an empty lesson script. Please try again.',
        });
        return;
      }

      const parsed = JSON.parse(rawJson) as GeneratedScript;
      const scenes = (parsed.scenes ?? []).slice(0, 5);

      const voiceStyle =
        subjectId === 'hindi'
          ? 'Warm, articulate Hindi school teacher explaining clearly'
          : subjectId === 'marathi'
          ? 'Warm, articulate Marathi school teacher explaining clearly'
          : 'Warm, clear, encouraging high school teacher explaining concepts';

      const scenesWithAudio = await Promise.all(
        scenes.map(async (scene) => {
          const audioDataUrl = await synthesizeSceneAudio(
            ai,
            scene.narration,
            voiceStyle
          );
          return {
            ...scene,
            audioDataUrl,
          };
        })
      );

      res.json({
        lessonTitle: parsed.lessonTitle,
        summaryCaption: parsed.summaryCaption,
        subjectTitle,
        scenes: scenesWithAudio,
      });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Failed to generate AI explanation video.';
      console.error('AI video lesson error:', error);
      res.status(500).json({ error: message });
    }
  });

  // --- Science & Study Diagram Visual Aid Generator (Gemini) ---
  interface DiagramPayload {
    diagramTitle: string;
    caption: string;
    keyLabels: string[];
    imageDataUrl: string;
  }

  const questionDiagramCache = new Map<string, DiagramPayload>();

  function sanitizeDiagramSvg(rawSvg: string): string | null {
    const match = rawSvg.match(/<svg[\s\S]*<\/svg>/i);
    if (!match) return null;
    let svg = match[0];

    // Strip any unsafe elements or event handlers
    svg = svg
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, '')
      .replace(/<iframe[\s\S]*?<\/iframe>/gi, '')
      .replace(/<object[\s\S]*?<\/object>/gi, '')
      .replace(/<embed[\s\S]*?>/gi, '')
      .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
      .replace(/javascript:/gi, '')
      .replace(/xlink:href\s*=\s*(?:"https?:[^"]*"|'https?:[^']*')/gi, '')
      .replace(/href\s*=\s*(?:"https?:[^"]*"|'https?:[^']*')/gi, '');

    if (!/xmlns\s*=/i.test(svg)) {
      svg = svg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
    }
    if (!/viewBox\s*=/i.test(svg)) {
      svg = svg.replace('<svg', '<svg viewBox="0 0 640 360"');
    }

    const base64 = Buffer.from(svg, 'utf8').toString('base64');
    return `data:image/svg+xml;base64,${base64}`;
  }

  app.post('/api/question-diagram', async (req, res) => {
    try {
      const {
        questionId,
        subjectName,
        chapterTitle,
        questionType,
        questionText,
        keyConcepts,
        forceRegenerate,
      } = req.body as {
        questionId?: number;
        subjectName?: string;
        chapterTitle?: string;
        questionType?: string;
        questionText?: string;
        keyConcepts?: string[];
        forceRegenerate?: boolean;
      };

      if (!questionText || !subjectName) {
        res.status(400).json({
          error: 'Subject and question text are required to generate a diagram.',
        });
        return;
      }

      const cacheKey = `${questionId ?? 'custom'}:${questionText.slice(0, 80)}`;
      if (!forceRegenerate && questionDiagramCache.has(cacheKey)) {
        res.json(questionDiagramCache.get(cacheKey));
        return;
      }

      const ai = getGeminiClient();

      const prompt = `Create a crisp, textbook-grade labeled educational SVG diagram for a Maharashtra State Board (MSCERT) Class 9 student to visually understand this question:

Subject: ${subjectName}
Chapter: ${chapterTitle ?? ''}
Question Type: ${questionType ?? ''}
Question: ${questionText}
Key Steps / Concepts: ${(keyConcepts ?? []).slice(0, 4).join(' | ')}

Strict SVG Drawing Rules:
- Root element MUST be <svg viewBox="0 0 640 360" width="640" height="360"> with a clean white background <rect width="640" height="360" rx="12" fill="#FFFFFF" />.
- Draw a clear, accurate scientific/mathematical/geographical schematic (such as free-body force arrows, circuit resistors in parallel, monocot vs dicot root/leaf/seed comparison, water pump height & potential energy diagram, parallel lines with transversal angles, right-angled triangle sides, or geological fold/fault cross-section).
- Keep ALL shapes, arrows, and text labels comfortably inside x: 28..612 and y: 28..332 so nothing clips.
- Use clean sans-serif typography (font-family="system-ui, sans-serif"), dark slate text (#0F172A, #334155), and clear color coding (#0284C7 blue, #059669 emerald, #D97706 amber, #DC2626 red) with arrowheads via <defs><marker>.
- Ensure text labels never overlap shapes or each other.
- Output ONLY valid SVG markup in svgMarkup (no scripts, no external URLs, no markdown fences).`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction:
            'You are an expert science and mathematics textbook illustrator creating accurate, clean, labeled SVG diagrams for Class 9 students.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              diagramTitle: { type: Type.STRING },
              caption: { type: Type.STRING },
              keyLabels: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              svgMarkup: { type: Type.STRING },
            },
            required: ['diagramTitle', 'caption', 'keyLabels', 'svgMarkup'],
          },
        },
      });

      const rawJson = (response.text ?? '').trim();
      if (!rawJson) {
        res.status(502).json({
          error: 'Gemini returned an empty diagram response. Please try again.',
        });
        return;
      }

      const parsed = JSON.parse(rawJson) as {
        diagramTitle: string;
        caption: string;
        keyLabels: string[];
        svgMarkup: string;
      };

      const imageDataUrl = sanitizeDiagramSvg(parsed.svgMarkup ?? '');
      if (!imageDataUrl) {
        res.status(502).json({
          error: 'Could not produce a valid diagram image. Click Regenerate to retry.',
        });
        return;
      }

      const payload: DiagramPayload = {
        diagramTitle: (parsed.diagramTitle || 'Concept Diagram').slice(0, 90),
        caption: (parsed.caption || '').slice(0, 220),
        keyLabels: Array.isArray(parsed.keyLabels)
          ? parsed.keyLabels.map((l) => String(l).trim()).filter(Boolean).slice(0, 5)
          : [],
        imageDataUrl,
      };

      questionDiagramCache.set(cacheKey, payload);
      res.json(payload);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Failed to generate question visual diagram.';
      console.error('Question diagram generation error:', error);
      res.status(500).json({ error: message });
    }
  });

  // --- Shared Community Notes REST + Real-Time WebSocket Session Hub ---
  interface ClientMeta {
    chapterId: string | null;
    peerName: string;
  }

  const httpServer = http.createServer(app);
  const wss = new WebSocketServer({
    server: httpServer,
    path: '/ws/shared-notes',
  });
  const clientMetaMap = new Map<WebSocket, ClientMeta>();

  function getActiveRoomCounts(): Record<string, number> {
    const counts: Record<string, number> = {};
    for (const [client, meta] of clientMetaMap.entries()) {
      if (client.readyState === WebSocket.OPEN && meta.chapterId) {
        counts[meta.chapterId] = (counts[meta.chapterId] ?? 0) + 1;
      }
    }
    return counts;
  }

  function broadcastEvent(payload: unknown) {
    const encoded = JSON.stringify(payload);
    for (const client of wss.clients) {
      if (client.readyState === WebSocket.OPEN) {
        client.send(encoded);
      }
    }
  }

  function broadcastPresence() {
    broadcastEvent({
      type: 'presence:updated',
      activeRooms: getActiveRoomCounts(),
    });
  }

  wss.on('connection', (ws) => {
    clientMetaMap.set(ws, { chapterId: null, peerName: 'Std IX Student' });

    // Send initial authoritative state on connect
    ws.send(
      JSON.stringify({
        type: 'init',
        notes: loadCommunityNotes(),
        countsByChapter: getCommunityCountsByChapter(),
        activeRooms: getActiveRoomCounts(),
      })
    );

    ws.on('message', (raw) => {
      try {
        const msg = JSON.parse(String(raw)) as {
          type?: string;
          chapterId?: string;
          peerName?: string;
        };
        if (msg.type === 'room:join') {
          const prev = clientMetaMap.get(ws);
          const nextChapter =
            typeof msg.chapterId === 'string' && msg.chapterId.trim()
              ? msg.chapterId.trim().slice(0, 40)
              : null;
          const nextName =
            typeof msg.peerName === 'string' && msg.peerName.trim()
              ? msg.peerName.trim().slice(0, 48)
              : prev?.peerName ?? 'Std IX Student';
          clientMetaMap.set(ws, {
            chapterId: nextChapter,
            peerName: nextName,
          });
          broadcastPresence();
        }
      } catch {
        // Ignore malformed socket frames
      }
    });

    ws.on('close', () => {
      clientMetaMap.delete(ws);
      broadcastPresence();
    });
  });

  app.get('/api/community-notes', (req, res) => {
    const allNotes = loadCommunityNotes();
    const chapterId =
      typeof req.query.chapterId === 'string' ? req.query.chapterId.trim() : '';
    const subjectId =
      typeof req.query.subjectId === 'string' ? req.query.subjectId.trim() : '';

    let filtered = allNotes;
    if (chapterId) {
      filtered = filtered.filter((n) => n.chapterId === chapterId);
    } else if (subjectId) {
      filtered = filtered.filter((n) => n.subjectId === subjectId);
    }

    res.json({
      notes: filtered,
      countsByChapter: getCommunityCountsByChapter(),
      activeRooms: getActiveRoomCounts(),
    });
  });

  app.post('/api/community-notes', (req, res) => {
    const result = createCommunityNote(req.body ?? {});
    if (result.error || !result.note) {
      res.status(400).json({ error: result.error ?? 'Invalid note payload.' });
      return;
    }

    broadcastEvent({
      type: 'note:created',
      note: result.note,
      countsByChapter: getCommunityCountsByChapter(),
    });

    res.status(201).json({
      note: result.note,
      countsByChapter: getCommunityCountsByChapter(),
    });
  });

  app.post('/api/community-notes/:id/toggle-upvote', (req, res) => {
    const noteId = req.params.id;
    const sessionId =
      typeof req.body?.sessionId === 'string' ? req.body.sessionId : '';
    const result = toggleCommunityNoteUpvote(noteId, sessionId);
    if (result.error || !result.note) {
      res.status(404).json({ error: result.error ?? 'Note not found.' });
      return;
    }

    broadcastEvent({
      type: 'note:updated',
      note: result.note,
    });

    res.json({ note: result.note });
  });

  app.delete('/api/community-notes/:id', (req, res) => {
    const noteId = req.params.id;
    const sessionId =
      typeof req.body?.sessionId === 'string'
        ? req.body.sessionId
        : typeof req.query.sessionId === 'string'
        ? req.query.sessionId
        : '';
    const result = deleteCommunityNote(noteId, sessionId);
    if (result.error || !result.deletedId) {
      res
        .status(result.status ?? 400)
        .json({ error: result.error ?? 'Could not delete note.' });
      return;
    }

    broadcastEvent({
      type: 'note:deleted',
      deletedId: result.deletedId,
      countsByChapter: getCommunityCountsByChapter(),
    });

    res.json({
      deletedId: result.deletedId,
      countsByChapter: getCommunityCountsByChapter(),
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
