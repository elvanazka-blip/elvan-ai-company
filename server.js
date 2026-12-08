const path = require('path');
const express = require('express');
const dotenv = require('dotenv');
const { GoogleGenAI } = require('@google/genai');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(__dirname, 'public')));

// Endpoint pemeriksaan status server (tidak pernah membocorkan isi API Key)
app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    company: 'ELVAN AI COMPANY',
    directorActive: true,
    otherAgentsActive: false,
    hasGeminiKey: Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim()),
  });
});

// Endpoint utama untuk AI Director (Tahap 1: hanya AI Director yang terhubung ke Gemini)
app.post('/api/director', async (req, res) => {
  try {
    const { command, priority = 'Sedang', targetAgent = 'director' } = req.body || {};

    if (!command || typeof command !== 'string' || !command.trim()) {
      return res.status(400).json({
        ok: false,
        error: 'Perintah untuk AI Director tidak boleh kosong.',
      });
    }

    const apiKey = process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.trim() : '';
    if (!apiKey) {
      return res.status(500).json({
        ok: false,
        error: 'GEMINI_API_KEY belum diatur di environment variable server. Silakan atur GEMINI_API_KEY di file .env atau menu Environment Variables hosting Anda.',
      });
    }

    const ai = new GoogleGenAI({ apiKey });

    const systemPrompt = [
      'Anda adalah AI Director di ELVAN AI COMPANY, direktur utama yang mengatur dan membagikan pekerjaan dalam sistem Multi-Agent AI.',
      'Saat ini hanya Anda (AI Director) yang aktif terhubung ke AI; empat agen lain (AI Researcher, AI Business, AI Creator, AI Analyst) masih dalam tahap persiapan antarmuka.',
      'Jawablah dalam bahasa Indonesia yang profesional, jelas, terstruktur, dan langsung dapat ditindaklanjuti.',
      'Tugas Anda:',
      '1. Pahami perintah dari pemilik perusahaan.',
      '2. Berikan ringkasan arahan strategis singkat.',
      '3. Susun rencana pembagian tugas yang jelas untuk AI Researcher, AI Business, AI Creator, dan AI Analyst (sebagai rencana kerja terstruktur).',
      '4. Berikan langkah awal yang paling prioritas.',
    ].join('\n');

    const userPrompt = [
      `Prioritas Perintah: ${priority}`,
      `Preferensi Target: ${targetAgent}`,
      `Perintah Pemilik Perusahaan: ${command.trim()}`,
    ].join('\n');

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `${systemPrompt}\n\n---\n${userPrompt}`,
    });

    const replyText = response && response.text ? response.text.trim() : '';
    if (!replyText) {
      return res.status(502).json({
        ok: false,
        error: 'Google Gemini tidak mengembalikan teks jawaban. Silakan coba ulangi perintah Anda.',
      });
    }

    return res.json({
      ok: true,
      agent: 'AI Director',
      model: 'gemini-2.5-flash',
      reply: replyText,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    console.error('[ELVAN AI Director Error]:', err && err.message ? err.message : err);
    return res.status(502).json({
      ok: false,
      error: 'Gagal terhubung ke Google Gemini API. Pastikan koneksi internet aktif dan GEMINI_API_KEY Anda valid.',
      detail: err && err.message ? err.message : 'Terjadi kesalahan pada server.',
    });
  }
});

// Fallback ke halaman utama
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`ELVAN AI COMPANY berjalan di http://localhost:${PORT}`);
});
