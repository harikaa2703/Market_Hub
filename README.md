# Market Hub 📈

Market Hub is an AI-powered e-commerce price tracking and market intelligence platform designed for both consumers and sellers. The platform helps users monitor product prices, receive alerts, analyze trends, and gain insights into competitor pricing through automated web scraping and data analytics.

---

## 🚀 Features

### 👤 User Features
- User Registration & Login
- Product Search and Tracking
- Price History Visualization
- Personalized Price Alerts
- Product Watchlist Management
- Notifications for Price Drops
- Product Trend Analysis

### 🏪 Seller Features
- Seller Dashboard
- Competitor Price Monitoring
- Market Trend Analysis
- Product Performance Insights
- Competition Tracking
- Business Reports and Analytics

### 🛠️ Admin Features
- Secure Admin Authentication
- Dashboard Analytics
- User & Seller Management
- Reports and Monitoring
- Platform Configuration

### 🤖 Intelligent Services
- Automated Product Price Scraping
- Historical Price Tracking
- Recommendation Engine
- Scheduled Data Collection
- Email Alert System
- Market Intelligence Reports

---

## 🏗️ Project Architecture

```
Market_Hub
│
├── frontend/          # React + TypeScript Frontend
│
├── backend/           # Node.js + Express Backend
│
├── MongoDB            # Database
│
├── Redis              # Caching Layer
│
├── RabbitMQ           # Message Queue
│
└── Puppeteer          # Product Price Scraping
```

---

## 💻 Tech Stack

### Frontend
- React.js
- TypeScript
- Vite
- Tailwind CSS
- ShadCN UI
- React Query
- Axios
- Recharts

### Backend
- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- Redis
- RabbitMQ
- JWT Authentication
- Nodemailer

### Web Scraping & Automation
- Puppeteer
- Puppeteer Extra
- Stealth Plugin
- Cheerio
- Node Cron

---

## 📊 Key Modules

### Authentication
- User Authentication
- Seller Authentication
- Admin Authentication
- JWT-Based Security

### Product Tracking
- Product Monitoring
- Price History Storage
- Alert Generation
- Trend Analysis

### Analytics
- Market Reports
- Competitor Insights
- Price Comparison
- Performance Tracking

### Notifications
- Email Alerts
- Price Drop Notifications
- Product Tracking Updates

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/harikaa2703/Market_Hub.git
cd Market_Hub
```

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## 🔑 Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=5000

MONGO_URI=your_mongodb_connection

JWT_SECRET=your_jwt_secret

REDIS_URL=your_redis_url

RABBITMQ_URL=your_rabbitmq_url

EMAIL_USER=your_email

EMAIL_PASS=your_email_password
```

---

## 📈 Future Enhancements

- AI-based Price Prediction
- Multi-Platform Product Tracking
- Mobile Application
- Real-Time Notifications
- Advanced Recommendation System
- Seller Revenue Forecasting

---

## 🎯 Use Cases

- Track product prices over time.
- Receive alerts when prices fall.
- Analyze market trends.
- Monitor competitor pricing.
- Make data-driven business decisions.

---

## 👩‍💻 Author

**Harika Kukkadapu**

GitHub: https://github.com/harikaa2703

---

## 📄 License

This project is developed for educational and research purposes.
