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

  // Initialize progress table
  db.run(`
    CREATE TABLE IF NOT EXISTS user_progress (
      user_id INTEGER,
      course_id TEXT,
      lesson_id INTEGER,
      completed BOOLEAN DEFAULT 0,
      score INTEGER DEFAULT 0,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (user_id, course_id, lesson_id),
      FOREIGN KEY (user_id) REFERENCES users(id)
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
