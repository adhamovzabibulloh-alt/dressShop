# 🌌 Dress Shop - Telegram Mini App

A beautiful, cosmic-themed e-commerce Telegram Mini App for browsing and purchasing dresses.

![Space Theme](https://img.shields.io/badge/Theme-Cosmic%20Space-blueviolet)
![Node.js](https://img.shields.io/badge/Node.js-v18+-green)
![React](https://img.shields.io/badge/React-v19-blue)

## ✨ Features

- 🛍️ **Product Catalog** - Browse products with beautiful cosmic-themed cards
- 🛒 **Shopping Cart** - Add products to cart with real-time updates
- ➕ **Add Products** - Admin functionality to add new products
- 🌟 **Cosmic Design** - Animated starfield background with cyan/pink nebula gradients
- 📱 **Telegram Integration** - Seamless checkout via Telegram's MainButton
- 🔥 **Firebase Backend** - Real-time Firestore database for products and users

## 🚀 Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React 19, Vite, TailwindCSS |
| **Backend** | Node.js, Express.js |
| **Database** | Firebase Firestore |
| **Bot** | Telegraf.js |
| **Tunnel** | Ngrok |

## 📦 Installation

### Prerequisites
- Node.js v18+
- Firebase project with Firestore enabled
- Telegram Bot Token (from [@BotFather](https://t.me/BotFather))
- Ngrok account (for tunneling)

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/adhamovzabibulloh-alt/dressShop.git
   cd dressShop
   ```

2. **Install dependencies**
   ```bash
   npm install
   cd client && npm install && cd ..
   ```

3. **Configure environment**
   Create a `.env` file in the root:
   ```env
   BOT_TOKEN=your_telegram_bot_token
   WEBAPP_URL=https://your-ngrok-url.ngrok-free.dev
   PORT=3000
   ```

4. **Add Firebase credentials**
   Place your `serviceAccountKey.json` in the root directory.

5. **Build the frontend**
   ```bash
   cd client && npm run build && cd ..
   ```

## 🏃 Running Locally

1. **Start Ngrok tunnel**
   ```bash
   npx ngrok http 3000
   ```

2. **Update `.env`** with the Ngrok URL

3. **Start the server**
   ```bash
   npm start
   ```

4. **Open your Telegram bot** and send `/start`

## 📁 Project Structure

```
dressShop/
├── server.js           # Express server + Telegram bot
├── package.json        # Backend dependencies
├── .env                # Environment variables (not in repo)
├── serviceAccountKey.json  # Firebase credentials (not in repo)
└── client/             # React frontend (Vite)
    ├── src/
    │   ├── App.jsx
    │   ├── index.css   # Cosmic theme styles
    │   ├── components/
    │   │   ├── ProductList.jsx
    │   │   ├── Cart.jsx
    │   │   ├── AddProduct.jsx
    │   │   └── BottomNav.jsx
    │   └── context/
    │       └── CartContext.jsx
    └── dist/           # Production build (not in repo)
```

## 🎨 Design

The app features a **cosmic space theme** with:
- ✨ Animated twinkling stars background
- 🌈 Cyan-to-pink nebula gradient accents
- 💫 Glowing glass-morphism panels
- 🚀 Smooth micro-animations

## 📄 License

MIT License - feel free to use for your own projects!

---

Made with 💜 for Telegram Mini Apps
