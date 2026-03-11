const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../dist')));

// ─── DATA ────────────────────────────────────────────────────────────────────

const products = [
  { id: 1, name: 'Rye Bread',        category: 'Breads',     price: 6.50, emoji: '🍞', desc: 'Dense, earthy & full of character',   badge: null },
  { id: 2, name: 'Pretzel',          category: 'Pretzels',   price: 3.50, emoji: '🥨', desc: 'Perfectly twisted, salted crust',      badge: null },
  { id: 3, name: 'Focaccia',         category: 'Breads',     price: 5.00, emoji: '🫓', desc: 'Herb-kissed & olive oil soaked',       badge: 'NEW' },
  { id: 4, name: 'Croissant',        category: 'Croissants', price: 4.00, emoji: '🥐', desc: 'Buttery layers, golden flake',         badge: null },
  { id: 5, name: 'Brioche',          category: 'Breads',     price: 5.50, emoji: '🍞', desc: 'Cloud-soft, rich & pillowy',          badge: null },
  { id: 6, name: 'Choco Chunk Cookie', category: 'Cookies', price: 4.50, emoji: '🍪', desc: 'Gooey center, crispy edge',            badge: '50% OFF' },
  { id: 7, name: 'Cinnamon Roll',    category: 'Pastries',   price: 5.00, emoji: '🌀', desc: 'Swirled perfection, cream cheese glaze', badge: '50% OFF' },
  { id: 8, name: 'Almond Croissant', category: 'Croissants', price: 4.00, emoji: '🥐', desc: 'Twice-baked with frangipane',         badge: '50% OFF' },
  { id: 9, name: 'Blueberry Muffin', category: 'Muffins',    price: 3.50, emoji: '🧁', desc: 'Bursting with wild blueberries',      badge: 'NEW' },
  { id:10, name: 'Sourdough Loaf',   category: 'Breads',     price: 8.00, emoji: '🍞', desc: '21-hour slow ferment',               badge: null },
  { id:11, name: 'Lemon Tart',       category: 'Pastries',   price: 5.50, emoji: '🥧', desc: 'Zingy curd, buttery shell',           badge: null },
  { id:12, name: 'Oat Cookie',       category: 'Cookies',    price: 3.00, emoji: '🍪', desc: 'Chewy, wholesome, satisfying',        badge: null },
];

const cart = {};

// ─── ROUTES ──────────────────────────────────────────────────────────────────

// Get all products (optional category filter)
app.get('/api/products', (req, res) => {
  const { category } = req.query;
  const filtered = category && category !== 'All Items'
    ? products.filter(p => p.category === category)
    : products;
  res.json(filtered);
});

// Get single product
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

// Get cart
app.get('/api/cart/:sessionId', (req, res) => {
  const { sessionId } = req.params;
  res.json(cart[sessionId] || []);
});

// Add to cart
app.post('/api/cart/:sessionId', (req, res) => {
  const { sessionId } = req.params;
  const { productId, quantity = 1 } = req.body;
  const product = products.find(p => p.id === Number(productId));
  if (!product) return res.status(404).json({ error: 'Product not found' });

  if (!cart[sessionId]) cart[sessionId] = [];
  const existing = cart[sessionId].find(i => i.productId === productId);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart[sessionId].push({ productId, quantity, product });
  }
  res.json(cart[sessionId]);
});

// Remove from cart
app.delete('/api/cart/:sessionId/:productId', (req, res) => {
  const { sessionId, productId } = req.params;
  if (!cart[sessionId]) return res.json([]);
  cart[sessionId] = cart[sessionId].filter(i => i.productId !== Number(productId));
  res.json(cart[sessionId]);
});

// Contact form
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields required' });
  }
  console.log(`[Contact] From: ${name} <${email}> — ${message}`);
  res.json({ success: true, message: 'Thanks! We\'ll be in touch soon.' });
});

// SPA fallback
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../dist/index.html'));
});

app.listen(PORT, () => {
  console.log(`🍞 Doughway server running on http://localhost:${PORT}`);
});
