// ==========================================
// CODE.GS - GOOGLE APPS SCRIPT BACKEND
// PLATFORM PREDIKSI TOGEL & AUTOMATED TRACKER 49 PASARAN
// ==========================================

/**
 * Handle HTTP GET Requests to serve the web application.
 * This delivers the single-page application with complete live ticker and predictive logic.
 */
function doGet(e) {
  // Load index.html compiled payload
  var htmlOutput = HtmlService.createTemplateFromFile('Index')
    .evaluate()
    .setTitle('Prediksi Togel & Automated Tracker 49 Pasaran')
    .setSandboxMode(HtmlService.SandboxMode.IFRAME)
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, shrink-to-fit=no');
    
  return htmlOutput;
}

/**
 * Global function to obtain or save custom configurations such as dynamic website redirection.
 * This runs natively on Google servers using PropertiesService.
 */
function saveCustomWebLink(url) {
  var userProperties = PropertiesService.getUserProperties();
  userProperties.setProperty('CUSTOM_WEB_LINK', url);
  return { success: true, url: url };
}

function getCustomWebLink() {
  var userProperties = PropertiesService.getUserProperties();
  var link = userProperties.getProperty('CUSTOM_WEB_LINK');
  return link || 'https://bobtogelonline.com'; // Default fallback matching React default
}

function saveCustomMarketWebLinks(jsonStr) {
  var userProperties = PropertiesService.getUserProperties();
  userProperties.setProperty('CUSTOM_MARKET_WEB_LINKS', jsonStr);
  return { success: true, json: jsonStr };
}

function getCustomMarketWebLinks() {
  var userProperties = PropertiesService.getUserProperties();
  var saved = userProperties.getProperty('CUSTOM_MARKET_WEB_LINKS');
  return saved || "{}";
}

/**
 * Handle AI Dream Interpretation natively within Google Apps Script using Google's servers.
 * Resolves the relative path issue since script.google.com has no Express server.
 */
function getGeminiTafsir(dream, pasaran) {
  // Get API key from User Properties or Script Properties
  var userProperties = PropertiesService.getUserProperties();
  var scriptProperties = PropertiesService.getScriptProperties();
  
  var apiKey = userProperties.getProperty('GEMINI_API_KEY') || 
               scriptProperties.getProperty('GEMINI_API_KEY');
               
  if (!apiKey) {
    return {
      error: "Konfigurasi Diperlukan",
      message: "GEMINI_API_KEY belum dikonfigurasi di Google Apps Script.\n\nSilakan buka 'Project Settings' (ikon roda gigi ⚙️) -> klik 'Add Script Property' -> buat property bernama 'GEMINI_API_KEY' dan isi dengan Google API Key Anda.",
      isConfigError: true
    };
  }

  var url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=" + apiKey;
  
  var systemPrompt = "Anda adalah seorang ahli 'Tafsir Mimpi' spiritual Indonesia dan pakar ramalan angka jitu Togel (Primbon Jawa).\n" +
                     "Tugas Anda adalah menafsirkan mimpi dari pengguna secara detail, mistis, dan menarik, kemudian memberikan prediksi nomor keberuntungan terkait entitas/kejadian di mimpi tersebut.\n" +
                     "Berikan respon Anda dalam struktur format JSON lengkap demi parsing otomatis. Terjemahkan mimpi ini ke dalam:\n" +
                     "1. 'meaning': Penjelasan makna mimpi/tafsiran mistis menarik dalam bahasa Indonesia (sekitar 3-4 kalimat).\n" +
                     "2. 'shio': Shio keberuntungan yang melambangkan mimpi tersebut (misal: 'Naga', 'Monyet', 'Ular', 'Ayam', dll).\n" +
                     "3. 'numbers': Hubungan angka mistis keberuntungan:\n" +
                     "   - '2d': 3 pasang angka 2-Digit (misal: ['23', '84', '15'])\n" +
                     "   - '3d': 2 baris angka 3-Digit (misal: ['423', '915'])\n" +
                     "   - '4d': 1 baris angka 4-Digit (misal: ['7423'])\n" +
                     "4. 'luckySymbol': Simbol atau benda keberuntungan dari mimpi tersebut (misal: 'Pedang Emas', 'Kunci Gerbang', 'Air Mancur').";
                     
  var userPrompt = "Mimpi saya: \"" + dream + "\"\n" +
                   "Ingin dipasangkan di pasaran: \"" + (pasaran || "Umum") + "\".\n\n" +
                   "Tafsirkan mimpi ini menjadi angka mistis keberuntungan Togel 2D, 3D, dan 4D sesuai ilmu primbon mistis Nusantara.";

  var payload = {
    "contents": [
      {
        "parts": [{ "text": userPrompt }]
      }
    ],
    "systemInstruction": {
      "parts": [{ "text": systemPrompt }]
    },
    "generationConfig": {
      "responseMimeType": "application/json"
    }
  };

  var options = {
    "method": "post",
    "contentType": "application/json",
    "payload": JSON.stringify(payload),
    "muteHttpExceptions": true
  };

  try {
    var response = UrlFetchApp.fetch(url, options);
    var responseCode = response.getResponseCode();
    var responseText = response.getContentText();
    
    if (responseCode !== 200) {
      return {
        error: "API_ERROR",
        message: "Gagal memproses API Gemini (Error " + responseCode + "): " + responseText
      };
    }
    
    var json = JSON.parse(responseText);
    var resultText = json.candidates[0].content.parts[0].text;
    return JSON.parse(resultText);
  } catch (err) {
    return {
      error: "FETCH_ERROR",
      message: "Gagal terhubung dengan layanan Google Gemini: " + err.toString()
    };
  }
}

/**
 * Save custom background base64 image chunked (under 9KB limit) into User Properties.
 */
function saveCustomBackground(base64Str) {
  var userProperties = PropertiesService.getUserProperties();
  
  // Clear any old background chunk properties
  var keys = userProperties.getKeys();
  for (var i = 0; i < keys.length; i++) {
    if (keys[i].indexOf('BG_CHUNK_') === 0) {
      userProperties.deleteProperty(keys[i]);
    }
  }
  userProperties.deleteProperty('BG_CHUNKS_COUNT');
  
  if (!base64Str) {
    return { success: true, message: 'Latar belakang dihapus secara permanen.' };
  }
  
  // Chunk size: 8000 chars to remain safely under the Google 9KB single property size limit
  var chunkSize = 8000;
  var chunksCount = Math.ceil(base64Str.length / chunkSize);
  
  // Impose total storage safety (max 60 chunks = ~480KB)
  if (chunksCount > 60) {
    return { success: false, error: 'Ukuran foto terlalu besar! Maksimal unggahan adalah 400KB.' };
  }
  
  for (var j = 0; j < chunksCount; j++) {
    var chunk = base64Str.substring(j * chunkSize, (j + 1) * chunkSize);
    userProperties.setProperty('BG_CHUNK_' + j, chunk);
  }
  userProperties.setProperty('BG_CHUNKS_COUNT', chunksCount.toString());
  
  return { success: true, chunksCount: chunksCount };
}

/**
 * Retrieve and assemble chunked base64 background image from User Properties.
 */
function getCustomBackground() {
  var userProperties = PropertiesService.getUserProperties();
  var countStr = userProperties.getProperty('BG_CHUNKS_COUNT');
  if (!countStr) return '';
  
  var count = parseInt(countStr, 10);
  var base64Str = '';
  for (var i = 0; i < count; i++) {
    var chunk = userProperties.getProperty('BG_CHUNK_' + i);
    if (chunk) {
      base64Str += chunk;
    }
  }
  return base64Str;
}

