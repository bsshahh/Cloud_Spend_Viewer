import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_PATH = path.join(__dirname, "../data/spend.json");

export const loadSpendData = () => {
  try {
    const raw = fs.readFileSync(DATA_PATH, "utf-8");
    return JSON.parse(raw).map(record => ({
      ...record,
      cost_usd: Number(record.cost_usd)
    }));
  } catch (err) {
    console.error("❌ Error reading data file:", err);
    return [];
  }
};
