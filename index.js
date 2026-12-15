import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const publicPath = path.join(__dirname, "public");
const PORT = process.env.PORT 
const INSTANCE_ID = process.env.INSTANCE_ID 

app.use(express.static(publicPath));

app.get("/api/message", (req, res) => {
  res.json({ text: `hello i am backend ${INSTANCE_ID}` });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on http://0.0.0.0:${PORT} (${INSTANCE_ID})`);
});