import express from 'express';
import jwt from 'jsonwebtoken';
import { openDb, saveDb } from '../db.js';
import dotenv from 'dotenv';

dotenv.config();

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret';
const DB_FILE = process.env.DATABASE_FILE || './server/database.sqlite';

// Middleware to authenticate token
const authenticate = (req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ error: 'Missing token' });
  const token = auth.replace(/^Bearer\s+/i, '');
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload;
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// Get progress for all courses
router.get('/', authenticate, async (req, res) => {
  try {
    const db = await openDb(DB_FILE);
    const result = db.exec('SELECT course_id, lesson_id, completed, score FROM user_progress WHERE user_id = ?', [req.user.id]);
    
    const progress = [];
    if (result.length > 0) {
      result[0].values.forEach(row => {
        progress.push({
          course_id: row[0],
          lesson_id: row[1],
          completed: !!row[2],
          score: row[3]
        });
      });
    }
    res.json({ progress });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update progress for a specific lesson
router.post('/update', authenticate, async (req, res) => {
  const { course_id, lesson_id, completed, score } = req.body;
  if (!course_id || lesson_id === undefined) {
    return res.status(400).json({ error: 'Missing course_id or lesson_id' });
  }

  try {
    const db = await openDb(DB_FILE);
    db.run(`
      INSERT INTO user_progress (user_id, course_id, lesson_id, completed, score, updated_at)
      VALUES (?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
      ON CONFLICT(user_id, course_id, lesson_id) DO UPDATE SET
        completed = excluded.completed,
        score = excluded.score,
        updated_at = CURRENT_TIMESTAMP
    `, [req.user.id, course_id, lesson_id, completed ? 1 : 0, score || 0]);
    saveDb();
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
