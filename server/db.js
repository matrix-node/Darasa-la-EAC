import initSqlJs from 'sql.js';
import fs from 'fs';
import path from 'path';

let db = null;
let dbPath = null;

export async function openDb(filename) {
  if (db) return db;
  
  dbPath = filename;
  
  // Ensure directory exists
  const dir = path.dirname(filename);
  if (dir && dir !== '.' && !fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  
  const SQL = await initSqlJs();
  
  // Load existing database or create new
  if (fs.existsSync(filename)) {
    const fileBuffer = fs.readFileSync(filename);
    db = new SQL.Database(fileBuffer);
  } else {
    db = new SQL.Database();
  }
  
  // Initialize users table
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT UNIQUE,
      password_hash TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
  
  saveDb();
  return db;
}

export function saveDb() {
  if (db && dbPath) {
    const data = db.export();
    const buffer = Buffer.from(data);
    fs.writeFileSync(dbPath, buffer);
  }
}
