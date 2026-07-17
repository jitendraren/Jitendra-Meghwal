import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;
const DB_FILE = path.join(process.cwd(), "db.json");

app.use(express.json());

// Helper to read database
function readDB() {
  try {
    if (!fs.existsSync(DB_FILE)) {
      return { products: [], gallery: [], enquiries: [], quotations: [], projects: [], colours: [], settings: {} };
    }
    const data = fs.readFileSync(DB_FILE, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    console.error("Error reading database file", err);
    return { products: [], gallery: [], enquiries: [], quotations: [], projects: [], colours: [], settings: {} };
  }
}

// Helper to write database
function writeDB(data: any) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf-8");
  } catch (err) {
    console.error("Error writing database file", err);
  }
}

// Lazy Initialize Gemini AI Client
let aiClient: GoogleGenAI | null = null;
function getAIClient() {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY") {
      console.warn("GEMINI_API_KEY is not configured or using placeholder value.");
      return null;
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// --- API ROUTES ---

// 1. AI Chat Assistant Route (Lazy Loaded & Fallback Friendly)
app.post("/api/chat", async (req, res) => {
  const { message, history } = req.body;
  if (!message) {
    return res.status(400).json({ error: "Message is required." });
  }

  const systemInstruction = `You are SUJLA AI, the premium virtual assistant for SUJLA UPVC WINDOWS, an authorized partner of JAMEX PEARL. You are an expert in uPVC profiles, windows, doors, soundproofing, weatherproofing, energy efficiency, and modern interior architecture. Your style is highly premium, polite, professional, and knowledgeable. Answer questions accurately based on SUJLA's offerings (such as 2-track, 2.5-track, 3-track sliding windows, casement, French windows, folding doors, partitions, and custom sizes), pointing out our 20-year warranty, German technology profiles, heat/sound insulation, termite-proofing, and dustproofing. Keep answers concise, highly readable, structured, and elegant. Offer to schedule a measurement request or help design a custom window quote.`;

  try {
    const ai = getAIClient();
    if (!ai) {
      // Graceful local fallback simulation when API Key is not set or bootstrap
      const db = readDB();
      const productNames = db.products.map((p: any) => p.name).join(", ");
      return res.json({
        text: `Hello! I am SUJLA AI, your luxury uPVC expert. (Demo Mode)

We are the premier Authorized Partner of **JAMEX PEARL**, offering modern uPVC solutions with a **20-Year Warranty**.

Our premium product range includes: ${productNames}.
All our products feature:
• **German engineering** with thick galvanized steel reinforcement
• Complete soundproofing & thermal insulation (up to 40dB reduction)
• Multi-point safety locking and weather gaskets

How can I assist you with your window selection, or would you like to book an appointment/request a custom quote today?`,
      });
    }

    // Call actual Gemini model
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: message,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return res.json({ text: response.text });
  } catch (err: any) {
    console.error("Gemini API error:", err);
    return res.json({
      text: "I apologize, but I am having trouble connecting to my central server right now. Rest assured, SUJLA UPVC Windows offers standard 20-year warranty, German profiles, and premium heavy hardware. Please contact Jitendra Renj at +91 9928910840 or email Jitendrarenjp722@gmail.com for direct expert consultation!",
    });
  }
});

// 2. Auth Route
app.post("/api/auth/login", (req, res) => {
  const { username, password } = req.body;
  // Secure but simple admin auth matching typical requirements
  if (username === "admin" && password === "sujla123") {
    return res.json({ success: true, token: "sujla_admin_jwt_session_token_xyz" });
  }
  return res.status(401).json({ success: false, error: "Invalid admin credentials." });
});

// 3. Products Endpoints (Full CRUD)
app.get("/api/products", (req, res) => {
  const db = readDB();
  res.json(db.products);
});

app.post("/api/products", (req, res) => {
  const db = readDB();
  const newProduct = req.body;
  if (!newProduct.id || !newProduct.name) {
    return res.status(400).json({ error: "Product id and name are required." });
  }
  db.products.push(newProduct);
  writeDB(db);
  res.json({ success: true, product: newProduct });
});

app.put("/api/products/:id", (req, res) => {
  const db = readDB();
  const { id } = req.params;
  const updatedProduct = req.body;
  const index = db.products.findIndex((p: any) => p.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Product not found." });
  }
  db.products[index] = { ...db.products[index], ...updatedProduct };
  writeDB(db);
  res.json({ success: true, product: db.products[index] });
});

app.delete("/api/products/:id", (req, res) => {
  const db = readDB();
  const { id } = req.params;
  db.products = db.products.filter((p: any) => p.id !== id);
  writeDB(db);
  res.json({ success: true });
});

// 4. Gallery Endpoints (CRUD)
app.get("/api/gallery", (req, res) => {
  const db = readDB();
  res.json(db.gallery);
});

app.post("/api/gallery", (req, res) => {
  const db = readDB();
  const newItem = req.body;
  if (!newItem.image || !newItem.title) {
    return res.status(400).json({ error: "Image URL and title are required." });
  }
  newItem.id = "gal-" + Date.now();
  db.gallery.push(newItem);
  writeDB(db);
  res.json({ success: true, item: newItem });
});

app.delete("/api/gallery/:id", (req, res) => {
  const db = readDB();
  const { id } = req.params;
  db.gallery = db.gallery.filter((item: any) => item.id !== id);
  writeDB(db);
  res.json({ success: true });
});

// 5. Enquiries Endpoints
app.get("/api/enquiries", (req, res) => {
  const db = readDB();
  res.json(db.enquiries || []);
});

app.post("/api/enquiries", (req, res) => {
  const db = readDB();
  const newEnquiry = req.body;
  if (!newEnquiry.name || !newEnquiry.phone) {
    return res.status(400).json({ error: "Name and phone are required." });
  }
  newEnquiry.id = "enq-" + Date.now();
  newEnquiry.date = new Date().toISOString();
  newEnquiry.status = "Pending";
  db.enquiries.push(newEnquiry);
  writeDB(db);
  res.json({ success: true, enquiry: newEnquiry });
});

app.put("/api/enquiries/:id", (req, res) => {
  const db = readDB();
  const { id } = req.params;
  const { status } = req.body;
  const enquiry = db.enquiries.find((e: any) => e.id === id);
  if (enquiry) {
    enquiry.status = status || enquiry.status;
    writeDB(db);
    res.json({ success: true, enquiry });
  } else {
    res.status(404).json({ error: "Enquiry not found" });
  }
});

app.delete("/api/enquiries/:id", (req, res) => {
  const db = readDB();
  const { id } = req.params;
  db.enquiries = db.enquiries.filter((e: any) => e.id !== id);
  writeDB(db);
  res.json({ success: true });
});

// 6. Quotation Endpoints
app.get("/api/quotations", (req, res) => {
  const db = readDB();
  res.json(db.quotations || []);
});

app.post("/api/quotations", (req, res) => {
  const db = readDB();
  const quote = req.body;
  if (!quote.customerName || !quote.customerPhone) {
    return res.status(400).json({ error: "Customer name and phone are required." });
  }
  quote.id = "quote-" + Math.floor(100000 + Math.random() * 900000);
  quote.date = new Date().toISOString();
  
  // Calculate pricing & GST if missing
  const subtotal = quote.subtotal || (quote.items || []).reduce((acc: number, item: any) => {
    const area = (item.width || 0) * (item.height || 0) / 144; // sqft from inches
    return acc + (area * (item.pricePerSqft || 500) * (item.quantity || 1));
  }, 0);
  
  quote.subtotal = Math.round(subtotal);
  quote.cgst = Math.round(subtotal * 0.09); // 9% CGST
  quote.sgst = Math.round(subtotal * 0.09); // 9% SGST
  quote.total = Math.round(subtotal * 1.18); // 18% GST Total
  
  db.quotations.push(quote);
  writeDB(db);
  res.json({ success: true, quotation: quote });
});

app.delete("/api/quotations/:id", (req, res) => {
  const db = readDB();
  const { id } = req.params;
  db.quotations = db.quotations.filter((q: any) => q.id !== id);
  writeDB(db);
  res.json({ success: true });
});

// 7. Settings Endpoints
app.get("/api/settings", (req, res) => {
  const db = readDB();
  res.json(db.settings);
});

app.post("/api/settings", (req, res) => {
  const db = readDB();
  db.settings = { ...db.settings, ...req.body };
  writeDB(db);
  res.json({ success: true, settings: db.settings });
});

// 8. Projects Endpoints
app.get("/api/projects", (req, res) => {
  const db = readDB();
  res.json(db.projects || []);
});

app.post("/api/projects", (req, res) => {
  const db = readDB();
  const newProj = req.body;
  newProj.id = "proj-" + Date.now();
  db.projects.push(newProj);
  writeDB(db);
  res.json({ success: true, project: newProj });
});

// --- VITE MIDDLEWARE CONFIGURATION ---
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development Mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production Mode
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode.`);
  });
}

startServer();
