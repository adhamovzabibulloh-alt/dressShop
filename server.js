require('dotenv').config();
const { Telegraf, Markup } = require('telegraf');
const express = require('express');
const cors = require('cors');
const admin = require('firebase-admin');
const serviceAccount = require('./serviceAccountKey.json');

// --- Firebase Setup ---
admin.initializeApp({
  credential: admin.credential.cert({
    ...serviceAccount,
    private_key: serviceAccount.private_key.replace(/\\n/g, '\n')
  })
});

const db = admin.firestore();

// --- Express App Setup (for API) ---
const app = express();
app.use(express.json());
app.use(cors());

// --- Telegram Bot Setup ---
const bot = new Telegraf(process.env.BOT_TOKEN);

bot.start((ctx) => {
  ctx.reply(
    'Добро пожаловать в Dress Shop! 👗\n\nПожалуйста, поделитесь вашим номером телефона для регистрации, чтобы мы могли оформить ваши будущие заказы.',
    Markup.keyboard([
      Markup.button.contactRequest('📱 Поделиться телефоном')
    ]).resize()
  );
});

bot.on('contact', async (ctx) => {
  const contact = ctx.message.contact;
  const userId = ctx.from.id;

  if (contact.user_id !== userId) {
    return ctx.reply('Пожалуйста, отправьте свой контакт, а не чужой.');
  }

  try {
    // Save to Firebase
    await db.collection('USERS').doc(String(userId)).set({
      telegram_id: userId,
      phone_number: contact.phone_number,
      first_name: contact.first_name,
      last_name: contact.last_name || '',
      username: ctx.from.username || '',
      created_at: admin.firestore.FieldValue.serverTimestamp()
    });

    const webAppUrl = process.env.WEBAPP_URL;

    ctx.reply(
      `Спасибо, ${contact.first_name}! Регистрация прошла успешно. ✅\n\nНажмите кнопку ниже, чтобы открыть магазин.`,
      Markup.inlineKeyboard([
        Markup.button.webApp('🛍 ОТКРЫТЬ МАГАЗИН', webAppUrl)
      ])
    );
  } catch (error) {
    console.error('Error saving user:', error);
    ctx.reply('Произошла ошибка при сохранении данных. Попробуйте позже.');
  }
});

bot.launch();

// --- API Routes ---

// Get all products
app.get('/api/products', async (req, res) => {
  try {
    const productsSnapshot = await db.collection('PRODUCTS').get();
    const products = productsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    res.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// Add a product
app.post('/api/products', async (req, res) => {
  try {
    const { title, price, image, description, category } = req.body;

    // Basic validation
    if (!title || !price || !image) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const newProduct = {
      title,
      price: Number(price),
      image,
      description: description || '',
      category: category || 'General',
      created_at: admin.firestore.FieldValue.serverTimestamp()
    };

    const docRef = await db.collection('PRODUCTS').add(newProduct);
    res.status(201).json({ id: docRef.id, ...newProduct });
  } catch (error) {
    console.error('Error adding product:', error);
    res.status(500).json({ error: 'Failed to add product' });
  }
});

// --- Serve React Frontend ---
const path = require('path');
app.use(express.static(path.join(__dirname, 'client/dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'client/dist', 'index.html'));
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Bot is also running...`);
});

// Enable graceful stop
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
