const fs = require("fs");
const path = require("path");

const outDir = path.join(__dirname, "public");
fs.mkdirSync(outDir, { recursive: true });

// Copy index.html vào thư mục public
fs.copyFileSync(
  path.join(__dirname, "index.html"),
  path.join(outDir, "index.html")
);

const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY || "",
  authDomain: process.env.FIREBASE_AUTH_DOMAIN || "",
  databaseURL: process.env.FIREBASE_DATABASE_URL || "",
  projectId: process.env.FIREBASE_PROJECT_ID || "",
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET || "",
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || "",
  appId: process.env.FIREBASE_APP_ID || ""
};

fs.writeFileSync(
  path.join(outDir, "config.js"),
  `window.__FIREBASE_CONFIG__ = ${JSON.stringify(firebaseConfig, null, 2)};\n`
);
