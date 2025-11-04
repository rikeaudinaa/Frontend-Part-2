import express from 'express';
import jwt from 'jsonwebtoken';
import pool from '../db.js';

const router = express.Router();

// Middleware verifikasi token
function verifyToken(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ error: 'No token provided' });
  const token = auth.split(' ')[1];
  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ error: 'Invalid token' });
    req.userId = decoded.id;
    next();
  });
}

// GET semua item user
router.get('/', verifyToken, async (req, res) => {
  const result = await pool.query('SELECT * FROM items WHERE user_id=$1', [req.userId]);
  res.json(result.rows);
});

// POST tambah item baru
router.post('/', verifyToken, async (req, res) => {
  const { title, description } = req.body;
  await pool.query(
    'INSERT INTO items (title, description, user_id) VALUES ($1, $2, $3)',
    [title, description, req.userId]
  );
  res.json({ message: 'Item ditambahkan' });
});

// PUT edit item
router.put('/:id', verifyToken, async (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;
  await pool.query(
    'UPDATE items SET title=$1, description=$2 WHERE id=$3',
    [title, description, id]
  );
  res.json({ message: 'Item diupdate' });
});

// DELETE item
router.delete('/:id', verifyToken, async (req, res) => {
  const { id } = req.params;
  await pool.query('DELETE FROM items WHERE id=$1', [id]);
  res.json({ message: 'Item dihapus' });
});

export default router;