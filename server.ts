import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client on the server side
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// API endpoint for health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// API endpoint for AI Dream Interpretation into lottery numbers (Tafsir Mimpi 4D/3D/2D)
app.post("/api/gemini/tafsir", async (req, res) => {
  try {
    const { dream, pasaran } = req.body;

    if (!dream || dream.trim() === "") {
      return res.status(400).json({ error: "Mimpi tidak boleh kosong" });
    }

    const systemPrompt = `Anda adalah seorang ahli "Tafsir Mimpi" spiritual Indonesia dan pakar ramalan angka jitu Togel (Primbon Jawa). 
Tugas Anda adalah menafsirkan mimpi dari pengguna secara detail, mistis, dan menarik, kemudian memberikan prediksi nomor keberuntungan terkait entitas/kejadian di mimpi tersebut.
Berikan respon Anda dalam struktur format JSON lengkap demi parsing otomatis. Terjemahkan mimpi ini ke dalam:
1. "meaning": Penjelasan makna mimpi/tafsiran mistis menarik dalam bahasa Indonesia (sekitar 3-4 kalimat).
2. "shio": Shio keberuntungan yang melambangkan mimpi tersebut (misal: "Naga", "Monyet", "Ular", "Ayam", dll).
3. "numbers": Hubungan angka mistis keberuntungan:
   - "2d": 3 pasang angka 2-Digit (misal: ["23", "84", "15"])
   - "3d": 2 baris angka 3-Digit (misal: ["423", "915"])
   - "4d": 1 baris angka 4-Digit (misal: ["7423"])
4. "luckySymbol": Simbol atau benda keberuntungan dari mimpi tersebut (misal: "Pedang Emas", "Kunci Gerbang", "Air Mancur").`;

    const userPrompt = `Mimpi saya: "${dream}"
Ingin dipasangkan di pasaran: "${pasaran || "Umum"}".

Tafsirkan mimpi ini menjadi angka mistis keberuntungan Togel 2D, 3D, dan 4D sesuai ilmu primbon mistis Nusantara.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["meaning", "shio", "numbers", "luckySymbol"],
          properties: {
            meaning: {
              type: Type.STRING,
              description: "Makna spiritual mistis dari mimpi tersebut menurut tafsir primbon jitu nusantara.",
            },
            shio: {
              type: Type.STRING,
              description: "Zodiak cina / shio hewan yang sesuai dengan lambang mimpi tersebut.",
            },
            luckySymbol: {
              type: Type.STRING,
              description: "Simbol benda keberuntungan yang muncul mewakili mimpi.",
            },
            numbers: {
              type: Type.OBJECT,
              required: ["2d", "3d", "4d"],
              properties: {
                "2d": {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Tiga pasang angka 2D unik berkaitan erat.",
                },
                "3d": {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Dua kelompok angka 3D unik berkaitan erat.",
                },
                "4d": {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Satu kelompok angka 4D jitu.",
                },
              },
            },
          },
        },
      },
    });

    const resultText = response.text || "{}";
    const resultJson = JSON.parse(resultText.trim());
    return res.json(resultJson);

  } catch (error: any) {
    console.error("Gemini Tafsir error:", error);
    return res.status(500).json({
      error: "Terjadi kesalahan pada mesin analisis AI. Silakan coba kembali.",
      details: error.message
    });
  }
});

// Configure Vite middleware or Static files serving
async function configureServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware integrated.");
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log("Serving compiled static assets in production.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is booting. Listening on port ${PORT}`);
  });
}

configureServer();
