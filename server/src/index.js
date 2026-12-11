import 'dotenv/config';
import { createApp } from './app.js';
import { connectDB } from './config/db.js';

const { PORT = 5000, MONGO_URI, JWT_SECRET } = process.env;

if (!MONGO_URI || !JWT_SECRET) {
  console.error('✖ Missing MONGO_URI or JWT_SECRET — copy .env.example to .env and fill it in.');
  process.exit(1);
}

await connectDB(MONGO_URI);
createApp().listen(PORT, () => console.log(`✔ AL-TEER API running on http://localhost:${PORT}`));
